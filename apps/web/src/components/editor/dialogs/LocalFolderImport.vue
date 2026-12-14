<script setup lang="ts">
import { computed, ref } from 'vue'
import { imageMime } from '@/services/local-images/path'
import { registerLocalImageSession } from '@/services/local-images/session'
import { useEditorStore } from '@/stores/editor'
import { usePostStore } from '@/stores/post'
import { useUIStore } from '@/stores/ui'

const emit = defineEmits<{ imported: [] }>()
const postStore = usePostStore()
const editorStore = useEditorStore()
const uiStore = useUIStore()
const files = ref<File[]>([])
const selected = ref('')
const error = ref('')
const busy = ref(false)
const markdowns = computed(() => files.value.filter(f => /\.(?:md|markdown)$/i.test(f.name)))
const count = computed(() => files.value.filter(f => imageMime(f.name)).length)
function pick(event: Event) {
  const input = event.target as HTMLInputElement
  files.value = Array.from(input.files ?? [])
  input.value = ''
  selected.value = markdowns.value[0]?.webkitRelativePath ?? ''
  error.value = markdowns.value.length ? '' : '文件夹内未找到 Markdown 文件'
}
async function importFolder() {
  const md = markdowns.value.find(f => f.webkitRelativePath === selected.value)
  if (!md || busy.value)
    return
  busy.value = true
  error.value = ''
  try {
    const content = await md.text()
    if (!content.trim())
      throw new Error('Markdown 文件为空')
    if (!uiStore.isShowImportMdDialog)
      return
    editorStore.flushContentToPostStore()
    postStore.addPost(md.name.replace(/\.(?:md|markdown)$/i, ''))
    const id = postStore.currentPostId
    registerLocalImageSession(id, md.webkitRelativePath, files.value)
    postStore.updatePostContent(id, content)
    emit('imported')
  }
  catch (e) { error.value = e instanceof Error ? e.message : String(e) }
  finally { busy.value = false }
}
</script>

<template>
  <div class="mt-3 space-y-2 rounded-md border p-3 text-sm">
    <label class="block font-medium" for="local-folder-input">导入文件夹（含本地图片，无需图床）</label>
    <input id="local-folder-input" type="file" webkitdirectory multiple :disabled="busy" class="block w-full text-xs" @change="pick">
    <template v-if="markdowns.length">
      <select v-model="selected" :disabled="busy" class="w-full rounded border bg-background p-2" aria-label="选择 Markdown 文件">
        <option v-for="md in markdowns" :key="md.webkitRelativePath" :value="md.webkitRelativePath">
          {{ md.webkitRelativePath }}
        </option>
      </select>
      <p class="text-xs text-muted-foreground">
        找到 {{ count }} 张候选图片；导入后在预览区查看匹配结果。刷新后需要重新导入素材。
      </p>
      <button type="button" :disabled="busy || !selected" class="w-full rounded bg-primary px-3 py-2 text-primary-foreground disabled:opacity-50" @click="importFolder">
        {{ busy ? '导入中…' : '导入选中文章' }}
      </button>
    </template>
    <p v-if="error" role="alert" class="text-destructive">
      {{ error }}
    </p>
  </div>
</template>
