<script setup lang="ts">
import { Check, FileImage, FolderOpen, Loader2, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { progress as Progress } from '@/components/ui/progress'
import { useImageUploader } from '@/composables/useImageUploader'
import { indexImageFolder, referenceKey } from '@/services/local-images/folder'
import { imageMime } from '@/services/local-images/path'
import { useUIStore } from '@/stores/ui'

const { t } = useI18n()
const uiStore = useUIStore()
const { upload } = useImageUploader()

// Batch upload state (covers the entire upload loop)
const isUploading = ref(false)

const isDialogOpen = computed({
  get: () => uiStore.isShowLocalImageUpload,
  set: (val) => {
    uiStore.isShowLocalImageUpload = val
  },
})

const selectedPaths = ref<Set<string>>(new Set())

const progressValue = ref(0)
const uploadResults = ref<Record<string, string>>({})
const uploadErrors = ref<Record<string, string>>({})

const folderFiles = ref<File[]>([])

const match = computed(() => indexImageFolder(folderFiles.value))
const matchedCount = computed(() => uiStore.localImageUploadData?.detectedPaths.filter(path => match.value(path)).length ?? 0)

const hasUploadAttempt = computed(() =>
  Object.keys(uploadResults.value).length > 0 || Object.keys(uploadErrors.value).length > 0,
)

const isAllUploaded = computed(() => {
  const paths = Array.from(selectedPaths.value)
  return paths.length > 0 && paths.every(p => uploadResults.value[p] && !uploadErrors.value[p])
})

watch(() => uiStore.localImageUploadData, (data) => {
  if (data) {
    selectedPaths.value = new Set(data.detectedPaths)
    progressValue.value = 0
    uploadResults.value = {}
    uploadErrors.value = {}
    folderFiles.value = []
  }
}, { immediate: true })

function handleFolderSelect(event: Event) {
  const files = (event.target as HTMLInputElement).files
  if (!files || files.length === 0)
    return

  uploadResults.value = {}
  uploadErrors.value = {}
  progressValue.value = 0
  folderFiles.value = Array.from(files)

  for (const path of selectedPaths.value) {
    if (!findMatchedFile(path)) {
      selectedPaths.value.delete(path)
    }
  }
  for (const path of uiStore.localImageUploadData?.detectedPaths || []) {
    if (findMatchedFile(path)) {
      selectedPaths.value.add(path)
    }
  }

  ;(event.target as HTMLInputElement).value = ''
}

function findMatchedFile(path: string) {
  return match.value(path)
}

function useLocal() {
  const data = uiStore.localImageUploadData
  if (!data)
    return
  const localFiles: [string, File][] = []
  for (const path of selectedPaths.value) {
    const file = findMatchedFile(path)
    if (!file || !imageMime(file.name)) {
      toast.error('请检查匹配结果，本地模式支持 PNG、JPEG、GIF 和 WebP')
      return
    }
    localFiles.push([referenceKey(path), file])
  }
  uiStore.localImageUploadData = { ...data, localFiles, processed: true }
  isDialogOpen.value = false
}

async function handleUpload() {
  if (!uiStore.localImageUploadData)
    return

  const pathsToUpload = Array.from(selectedPaths.value)
  const total = pathsToUpload.length
  if (total === 0) {
    toast.warning(t('localImage.selectAtLeastOne'))
    return
  }

  const unmatched = pathsToUpload.filter(p => !findMatchedFile(p))
  if (unmatched.length > 0) {
    toast.error(t('localImage.notFoundInFolder', { paths: unmatched.join(', ') }))
    return
  }

  progressValue.value = 0
  uploadResults.value = {}
  uploadErrors.value = {}
  isUploading.value = true

  // File-to-URL cache to avoid re-uploading the same file
  const fileUrlMap = new WeakMap<File, string>()

  for (let i = 0; i < pathsToUpload.length; i++) {
    const path = pathsToUpload[i]!
    try {
      const file = findMatchedFile(path)!
      let url = fileUrlMap.get(file)
      if (!url) {
        url = await upload(file)
        fileUrlMap.set(file, url)
      }
      uploadResults.value[path] = url
    }
    catch (err: unknown) {
      uploadErrors.value[path] = (err as Error).message || t('localImage.uploadFailed')
    }
    progressValue.value = Math.round(((i + 1) / total) * 100)
  }
  isUploading.value = false
}

function handleApply() {
  if (!uiStore.localImageUploadData)
    return

  // Replace only image syntax `![alt](path)` paths with uploaded URLs
  let content = uiStore.localImageUploadData.markdownContent
  for (const [path, url] of Object.entries(uploadResults.value)) {
    const escaped = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    content = content
      .replace(new RegExp(`(!\\[[^\\]]*\\]\\()${escaped}\\)`, 'g'), `$1${url})`)
      .replace(new RegExp(`(!\\[[^\\]]*\\]\\(\\.\\/)${escaped}\\)`, 'g'), `$1${url})`)
  }

  uiStore.localImageUploadData = {
    markdownContent: content,
    detectedPaths: [],
    processed: true,
  }
  isDialogOpen.value = false
}

function handleSkip() {
  if (uiStore.localImageUploadData) {
    uiStore.localImageUploadData = {
      ...uiStore.localImageUploadData,
      processed: true,
      skipUpload: true,
    }
  }
  isDialogOpen.value = false
}

function onOpenChange(val: boolean) {
  if (!val) {
    isDialogOpen.value = false
    uiStore.localImageUploadData = null
  }
}
</script>

<template>
  <Dialog :open="isDialogOpen" @update:open="onOpenChange">
    <DialogContent class="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{{ t('localImage.title') }}</DialogTitle>
        <DialogDescription>
          {{ t('localImage.description') }}
        </DialogDescription>
      </DialogHeader>

      <div v-if="uiStore.localImageUploadData" class="space-y-4">
        <div class="rounded-md border">
          <div class="flex items-center justify-between border-b px-4 py-2">
            <span class="text-sm font-medium">
              {{ t('localImage.detectedCount', { count: uiStore.localImageUploadData.detectedPaths.length }) }}
            </span>
            <span v-if="folderFiles.length > 0" class="text-xs text-muted-foreground">
              {{ t('localImage.matchedCount', { matched: matchedCount, total: uiStore.localImageUploadData.detectedPaths.length }) }}
            </span>
          </div>
          <div class="max-h-48 overflow-auto p-2">
            <div
              v-for="path in uiStore.localImageUploadData.detectedPaths"
              :key="path"
              class="flex items-center gap-2 rounded px-2 py-1.5 text-xs"
              :class="{
                'bg-primary/5': selectedPaths.has(path),
                'text-muted-foreground': !selectedPaths.has(path),
              }"
            >
              <input
                type="checkbox"
                :checked="selectedPaths.has(path)"
                :aria-label="path"
                class="h-3.5 w-3.5 shrink-0 accent-primary"
                @change="selectedPaths.has(path) ? selectedPaths.delete(path) : selectedPaths.add(path)"
              >
              <FileImage class="h-3.5 w-3.5 shrink-0" />
              <span class="truncate" :title="path">{{ path }}</span>
              <span v-if="folderFiles.length && !findMatchedFile(path)" class="ml-auto shrink-0 text-amber-600">{{ findMatchedFile(path) === null ? '同名冲突' : '未找到' }}</span>
              <span v-else-if="uploadResults[path]" class="ml-auto shrink-0 text-green-600">
                <Check class="h-3.5 w-3.5" />
              </span>
              <span v-else-if="uploadErrors[path]" class="ml-auto shrink-0 text-destructive" :title="uploadErrors[path]">
                上传失败 <X class="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>

        <Progress v-if="isUploading || progressValue > 0" :model-value="progressValue" class="h-1.5" />

        <label v-if="!isAllUploaded" class="block">
          <input
            type="file"
            :disabled="isUploading"
            webkitdirectory
            multiple
            accept="image/*"
            class="hidden"
            @change="handleFolderSelect"
          >
          <Button variant="outline" class="w-full" as="span">
            <FolderOpen class="mr-2 h-4 w-4" />
            {{ folderFiles.length > 0 ? t('localImage.folderSelected', { count: folderFiles.length }) : t('localImage.selectFolder') }}
          </Button>
        </label>

        <Button v-if="folderFiles.length && !isAllUploaded" class="w-full" :disabled="isUploading || !selectedPaths.size" @click="useLocal">
          仅本地使用（无需图床）
        </Button>
        <div v-if="isAllUploaded" class="flex justify-end pt-2">
          <Button @click="handleApply">
            {{ t('common.done') }}
          </Button>
        </div>
        <div v-else-if="hasUploadAttempt" class="flex items-center justify-between gap-2 pt-2">
          <Button variant="link" class="px-2 text-muted-foreground" @click="handleSkip">
            {{ t('common.skip') }}
          </Button>
          <div class="flex gap-2">
            <Button
              v-if="Object.keys(uploadResults).length > 0"
              @click="handleApply"
            >
              {{ t('common.done') }}
            </Button>
            <Button variant="outline" @click="handleUpload">
              {{ t('localImage.reupload') }}
            </Button>
          </div>
        </div>
        <div v-else class="flex items-center justify-between gap-2 pt-2">
          <Button variant="link" class="px-2 text-muted-foreground" @click="handleSkip">
            {{ t('common.skip') }}
          </Button>
          <div class="flex gap-2">
            <Button
              :disabled="isUploading || selectedPaths.size === 0 || matchedCount === 0"
              @click="handleUpload"
            >
              <Loader2 v-if="isUploading" class="mr-2 h-4 w-4 animate-spin" />
              {{ isUploading ? t('common.uploading') : t('localImage.uploadImages') }}
            </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>
