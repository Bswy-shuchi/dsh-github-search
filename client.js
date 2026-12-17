/**
 * github search —— 侧栏底部「热启动」右侧的小按键。
 *
 * 交互：点一下 → 在按键上方弹一个小框 → 输入关键词回车 → 立即新开一个会话、重命名成
 * 「github搜索-<短名>」、把「在github上搜索【关键词】，并说明该项目」发出去。
 * 短名只用于会话标题（≤9 个中英文单位），实际搜索用的是用户输入的原话。
 *
 * 设计契约见同目录 DESIGN.md（档位：工具；主参考：Linear）。
 * 全部逻辑在客户端；Host 半边是空的（见 index.js）。
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-github-search',

  factory(require) {
    const React = require('react')
    const h = React.createElement

    const STYLE_ID = 'dsh-github-search-style'
    const TITLE_PREFIX = 'github搜索-'
    const TITLE_UNITS = 9
    const TITLE_CHARS = 30
    const PANEL_WIDTH = 268
    const DONE_MS = 2200

    const CSS = `
div.ghs-root{display:flex;align-items:center;justify-content:flex-start;flex:0 0 auto;align-self:center;width:max-content;max-width:100%;min-width:0;padding:6px 0 0;margin:0}
div.ghs-root>.ghs-chip{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:max-content;max-width:100%;gap:6px;height:26px;min-height:26px;padding:0 12px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1,#E4E4E7);border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#18181B);font-family:inherit;font-size:12px;font-weight:500;line-height:1;letter-spacing:0;white-space:nowrap;cursor:pointer;transition:background-color .12s ease,border-color .12s ease,color .12s ease}
.ghs-chip:hover{background:var(--dsw-alias-bg-layer-2,#F4F4F5);border-color:var(--dsw-alias-border-l2,#D4D4D8)}
.ghs-chip:active{background:var(--dsw-alias-bg-layer-3,#EBEBED)}
.ghs-chip:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5E6AD2);outline-offset:1px}
.ghs-chip[data-open="true"]{background:var(--dsw-alias-bg-layer-2,#F4F4F5);border-color:var(--dsw-alias-border-l2,#D4D4D8)}
.ghs-chip[data-state="done"]{color:var(--dsw-alias-brand-primary,#5E6AD2);border-color:currentColor}
div.ghs-root>.ghs-chip[data-narrow="true"]{width:26px;padding:0;justify-content:center;gap:0}
.ghs-glyph{display:inline-flex;flex:none;align-items:center;justify-content:center;width:14px;height:14px;color:currentColor}
.ghs-glyph svg{display:block}
.ghs-label{display:block;max-width:132px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ghs-pop{position:fixed;z-index:80;box-sizing:border-box;width:${PANEL_WIDTH}px;padding:12px;border:1px solid var(--dsw-alias-border-l1,#E4E4E7);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#FFFFFF);color:var(--dsw-alias-label-primary,#18181B);box-shadow:0 10px 28px rgba(9,9,11,.14),0 2px 6px rgba(9,9,11,.06);font-family:inherit}
.ghs-cap{margin:0 0 8px;font-size:11px;font-weight:500;line-height:1.4;color:var(--dsw-alias-label-secondary,#52525B)}
.ghs-input{display:block;width:100%;height:32px;box-sizing:border-box;padding:0 8px;border:1px solid var(--dsw-alias-border-l1,#E4E4E7);border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#18181B);font-family:inherit;font-size:13px;line-height:1.4;outline:none;transition:border-color .12s ease,box-shadow .12s ease}
.ghs-input::placeholder{color:var(--dsw-alias-label-secondary,#52525B)}
.ghs-input:hover{border-color:var(--dsw-alias-border-l2,#D4D4D8)}
.ghs-input:focus-visible{border-color:var(--dsw-alias-brand-primary,#5E6AD2);box-shadow:0 0 0 3px rgba(94,106,210,.18)}
.ghs-input[disabled]{cursor:progress;opacity:.6}
.ghs-hint{margin:8px 0 0;overflow:hidden;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary,#52525B);font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap}
.ghs-err{margin:8px 0 0;font-size:11px;line-height:1.5;color:var(--dsw-alias-state-error,#B91C1C)}
.ghs-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:12px}
.ghs-btn{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border:1px solid var(--dsw-alias-border-l1,#E4E4E7);border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary,#18181B);font-family:inherit;font-size:12px;font-weight:500;line-height:1;white-space:nowrap;cursor:pointer;transition:background-color .12s ease,border-color .12s ease,color .12s ease}
.ghs-btn:hover{background:var(--dsw-alias-bg-layer-2,#F4F4F5);border-color:var(--dsw-alias-border-l2,#D4D4D8)}
.ghs-btn:active{background:var(--dsw-alias-bg-layer-3,#EBEBED)}
.ghs-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5E6AD2);outline-offset:1px}
.ghs-btn[disabled]{cursor:not-allowed;opacity:.45}
.ghs-btn-primary{border-color:transparent;background:var(--dsw-alias-brand-primary,#5E6AD2);color:#FFFFFF}
.ghs-btn-primary:hover{border-color:transparent;background:#6E79DB}
.ghs-btn-primary:active{border-color:transparent;background:#4E5AC6}
.ghs-btn-primary[disabled]{background:var(--dsw-alias-brand-primary,#5E6AD2);opacity:.45}
.ghs-spin{display:inline-block;width:12px;height:12px;box-sizing:border-box;border:1.5px solid rgba(24,24,27,.25);border-top-color:currentColor;border-radius:50%;animation:ghs-spin .7s linear infinite}
.ghs-spin-light{border-color:rgba(255,255,255,.35);border-top-color:#FFFFFF}
@keyframes ghs-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.ghs-chip,.ghs-btn,.ghs-input{transition:none}.ghs-spin{animation-duration:1.6s}}
`

    let pluginCtx = null
    const MAGNIFIER = h('svg', {
      width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none',
      'aria-hidden': 'true', focusable: 'false',
    },
      h('circle', { cx: 6, cy: 6, r: 4.25, stroke: 'currentColor', strokeWidth: 1.5 }),
      h('path', { d: 'M9.2 9.2L12.2 12.2', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }),
      h('path', { d: 'M4.1 6h3.8', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', opacity: 0.55 }),
    )

    function injectStyle() {
      if (typeof document === 'undefined') return
      let node = document.getElementById(STYLE_ID)
      if (!node) {
        node = document.createElement('style')
        node.id = STYLE_ID
        document.head.appendChild(node)
      }
      if (node.textContent !== CSS) node.textContent = CSS
    }

    function errorText(err) {
      if (!err) return '未知错误'
      const message = String((err && err.message) || err)
      return message || '未知错误'
    }

    /** 会话短名：≤9 个中英文单位、≤30 字符，只影响会话标题。 */
    function shortName(input) {
      const text = String(input || '').replace(/\s+/g, ' ').trim()
      let out = ''
      let units = 0
      const isCjk = (ch) => /[\u3400-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\uFF00-\uFFEF]/.test(ch)
      for (const ch of Array.from(text)) {
        if (/\s/.test(ch)) {
          if (!out || out.endsWith('-') || out.endsWith(' ')) continue
          if (units + 1 > TITLE_UNITS) break
          out += ' '
          units += 1
          continue
        }
        const cost = isCjk(ch) ? 1 : (ch === '-' ? 0.5 : 1)
        if (units + cost > TITLE_UNITS || out.length + 1 > TITLE_CHARS) break
        out += ch
        units += cost
      }
      out = out.replace(/[\s\-_]+$/, '').trim()
      return out || Array.from(text).slice(0, TITLE_UNITS).join('')
    }

    function promptText(query) {
      return '在github上搜索【' + String(query || '').trim() + '】，并说明该项目'
    }

    function service(name) {
      if (!pluginCtx || typeof pluginCtx.get !== 'function') return undefined
      try { return pluginCtx.get(name) } catch (e) { return undefined }
    }

    function snapshotOf(serviceHandle) {
      try {
        const store = serviceHandle && serviceHandle.list
        const state = store && typeof store.getSnapshot === 'function' ? store.getSnapshot() : store
        return state && typeof state === 'object' ? state : undefined
      } catch (e) { return undefined }
    }

    /** 快照可能是 {items} 也可能是 {ids, byId}，两种都认。 */
    function itemsOf(serviceHandle) {
      const state = snapshotOf(serviceHandle)
      if (!state) return []
      if (Array.isArray(state.items)) return state.items
      if (Array.isArray(state.ids) && state.byId) {
        return state.ids.map((id) => state.byId[id]).filter(Boolean)
      }
      if (state.byId && typeof state.byId === 'object') return Object.keys(state.byId).map((k) => state.byId[k])
      return []
    }

    function timeOf(value) {
      if (typeof value === 'number') return value
      const parsed = Date.parse(String(value || ''))
      return Number.isFinite(parsed) ? parsed : 0
    }

    /**
     * 宿主没有「当前工作区」的读接口，用 document.title 找当前会话、再用它的 cwd 去工作区列表里比对；
     * 比不中时退回「成员最近更新」的那个工作区。找不到就返回 undefined，由 startSearch 走无工作区分支。
     */
    function currentWorkspaceId(sessions) {
      try {
        const summaries = itemsOf(sessions)
        const current = findCurrentSummary(summaries)
        const items = itemsOf(service('workspaces'))
        if (current && current.workspaceId) return current.workspaceId
        if (!items.length) return undefined
        if (current && current.cwd) {
          const hit = items.find((item) => samePath(item.path, current.cwd))
          if (hit) return hit.workspaceId
        }
        let best
        let bestAt = -1
        for (const item of items) {
          let at = timeOf(item.updatedAt)
          for (const sessionId of item.sessionIds || []) {
            const summary = summaries.find((candidate) => candidate && (candidate.id === sessionId || candidate.sessionId === sessionId))
            const candidateAt = timeOf(summary && summary.updatedAt)
            if (candidateAt > at) at = candidateAt
          }
          if (at >= bestAt) { bestAt = at; best = item }
        }
        return best ? best.workspaceId : undefined
      } catch (e) {
        return undefined
      }
    }

    function samePath(left, right) {
      const norm = (p) => String(p || '').replace(/[\\/]+/g, '/').replace(/\/+$/, '').toLowerCase()
      return Boolean(left && right && norm(left) === norm(right))
    }

    function findCurrentSummary(summaries) {
      const docTitle = String((typeof document !== 'undefined' && document.title) || '')
        .replace(/\s*[—–-]\s*DeepSeek Harness\s*$/, '')
        .trim()
      if (!docTitle) return undefined
      return summaries.find((item) => item && (item.displayTitle === docTitle || item.title === docTitle))
    }

    async function applyToSession(sessions, sessionId, title, text) {
      const run = async (ref) => {
        const binding = await ref.ready
        let titleError = null
        try {
          const renamed = await binding.session.rename(title)
          if (renamed && renamed.ok === false) titleError = (renamed.error && renamed.error.message) || '改名被拒绝'
        } catch (e) { titleError = errorText(e) }
        const sent = await binding.session.prompt([{ type: 'text', text }], 'queue')
        const sendError = sent && sent.ok === false
          ? ((sent.error && sent.error.message) || '发送被拒绝')
          : null
        return { titleError, sendError }
      }
      if (typeof sessions.using === 'function') {
        return sessions.using(sessionId, { source: 'controllerOperation' }, run)
      }
      const ref = sessions.retain(sessionId, { source: 'controllerOperation' })
      try {
        return await run(ref)
      } finally {
        try { if (ref && typeof ref.release === 'function') ref.release() } catch (e) {}
      }
    }

    function fallbackToDraft(ui, text) {
      if (!ui || typeof ui.startSession !== 'function') return false
      ui.startSession(undefined, {
        prompt: text,
        clearPreviousDraft: false,
        whenDraftExists: 'replace',
      })
      return true
    }

    /**
     * 新建会话 → 打开 → 改名 → 发送。
     * 建会话三条路按可用性依次退：sessions.create → uiWorkspace.connectWorkspace（复用/新建空白会话）
     * → uiWorkspace.startSession 只预填草稿（不发送）。前两条都会真的把消息发出去。
     */
    async function startSearch(rawQuery) {
      const query = String(rawQuery || '').trim()
      if (!query) throw new Error('关键词是空的')
      const text = promptText(query)
      const title = TITLE_PREFIX + shortName(query)
      const sessions = service('sessions')
      const ui = service('uiWorkspace')

      if (!sessions) {
        if (fallbackToDraft(ui, text)) return { prefilled: true }
        throw new Error('这个版本拿不到 sessions 服务，无法新建会话')
      }

      const workspaceId = currentWorkspaceId(sessions)
      const failures = []
      let sessionId

      if (typeof sessions.create === 'function') {
        try {
          sessionId = await sessions.create(workspaceId ? { workspaceId } : {})
        } catch (e) {
          failures.push('sessions.create: ' + errorText(e))
        }
      }

      if (!sessionId && ui && typeof ui.connectWorkspace === 'function' && workspaceId) {
        try {
          sessionId = await ui.connectWorkspace(workspaceId)
        } catch (e) {
          failures.push('connectWorkspace: ' + errorText(e))
        }
      }

      if (!sessionId) {
        if (fallbackToDraft(ui, text)) return { prefilled: true }
        throw new Error('新建会话失败：' + (failures.join('；') || '没有可用的建会话接口'))
      }

      try {
        if (ui && typeof ui.openSession === 'function') ui.openSession(sessionId)
      } catch (e) {}

      const result = await applyToSession(sessions, sessionId, title, text)
      if (result && result.sendError) {
        throw new Error('会话已建好（' + title + '），但消息没发出去：' + result.sendError)
      }
      return { sessionId, title, titleError: result && result.titleError }
    }

    function GithubSearchChip(props) {
      const narrow = Boolean(props && props.wide === false)
      const [open, setOpen] = React.useState(false)
      const [value, setValue] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState('')
      const [doneAt, setDoneAt] = React.useState(0)
      const [anchor, setAnchor] = React.useState(null)
      const rootRef = React.useRef(null)
      const popRef = React.useRef(null)
      const inputRef = React.useRef(null)
      const doneTimer = React.useRef(null)

      const done = doneAt > 0

      React.useEffect(() => () => {
        if (doneTimer.current) clearTimeout(doneTimer.current)
      }, [])

      React.useEffect(() => {
        if (!open) return undefined
        const place = () => {
          const node = rootRef.current
          if (!node || typeof node.getBoundingClientRect !== 'function') return
          const rect = node.getBoundingClientRect()
          const viewportWidth = (typeof window !== 'undefined' && window.innerWidth) || 0
          const viewportHeight = (typeof window !== 'undefined' && window.innerHeight) || 0
          const left = Math.max(8, Math.min(Math.round(rect.left), Math.max(8, viewportWidth - PANEL_WIDTH - 8)))
          const bottom = Math.max(8, Math.round(viewportHeight - rect.top + 8))
          setAnchor({ left, bottom })
        }
        place()
        const onPointerDown = (event) => {
          const target = event && event.target
          if (popRef.current && popRef.current.contains && popRef.current.contains(target)) return
          if (rootRef.current && rootRef.current.contains && rootRef.current.contains(target)) return
          setOpen(false)
        }
        const onKeyDown = (event) => {
          if (event && event.key === 'Escape') {
            event.stopPropagation()
            setOpen(false)
            return
          }
          if (event && event.key === 'Enter' && event.preventDefault && busy) event.preventDefault()
        }
        document.addEventListener('mousedown', onPointerDown, true)
        document.addEventListener('keydown', onKeyDown, true)
        window.addEventListener('resize', place)
        window.addEventListener('scroll', place, true)
        return () => {
          document.removeEventListener('mousedown', onPointerDown, true)
          document.removeEventListener('keydown', onKeyDown, true)
          window.removeEventListener('resize', place)
          window.removeEventListener('scroll', place, true)
        }
      }, [open, busy])

      React.useEffect(() => {
        if (!open) return undefined
        const timer = setTimeout(() => {
          const node = inputRef.current
          if (node && typeof node.focus === 'function') node.focus()
        }, 20)
        return () => clearTimeout(timer)
      }, [open])

      const close = () => {
        setOpen(false)
        setError('')
      }

      const submit = async () => {
        const query = String(value || '').trim()
        if (!query || busy) return
        setBusy(true)
        setError('')
        try {
          const result = await startSearch(query)
          if (result && result.prefilled) {
            setError('已把提示词放进新会话输入框，按回车发出')
            setBusy(false)
            return
          }
          setValue('')
          setOpen(false)
          setDoneAt(Date.now())
          if (doneTimer.current) clearTimeout(doneTimer.current)
          doneTimer.current = setTimeout(() => setDoneAt(0), DONE_MS)
        } catch (e) {
          setError(errorText(e))
        } finally {
          setBusy(false)
        }
      }

      const label = busy ? '开新会话…' : done ? '已开新会话' : 'github search'
      const preview = shortName(value)

      const chip = h('button', {
        type: 'button',
        className: 'ghs-chip',
        'data-open': open ? 'true' : 'false',
        'data-state': done ? 'done' : 'idle',
        'data-narrow': narrow ? 'true' : 'false',
        'aria-haspopup': 'dialog',
        'aria-expanded': open ? 'true' : 'false',
        'aria-label': 'github search：输入关键词，自动新开一个会话去 GitHub 搜索',
        title: 'github search：输入关键词，自动新开一个会话去 GitHub 搜索',
        onClick: () => {
          if (open) { close(); return }
          setError('')
          setOpen(true)
        },
      },
        h('span', { className: 'ghs-glyph' }, busy ? h('span', { className: 'ghs-spin' }) : MAGNIFIER),
        narrow ? null : h('span', { className: 'ghs-label' }, label))

      if (!open) return h('div', { className: 'ghs-root', ref: rootRef }, chip)

      const dialog = h('div', {
        ref: popRef,
        role: 'dialog',
        'aria-label': '在 GitHub 搜索',
        'aria-busy': busy ? 'true' : 'false',
        className: 'ghs-pop',
        style: anchor ? { left: anchor.left + 'px', bottom: anchor.bottom + 'px' } : { left: 0, bottom: 0, visibility: 'hidden' },
      },
        h('p', { className: 'ghs-cap' }, '在 GitHub 搜索'),
        h('input', {
          ref: inputRef,
          type: 'text',
          className: 'ghs-input',
          value,
          disabled: busy,
          spellCheck: false,
          autoComplete: 'off',
          placeholder: '输入关键词，回车开搜',
          'aria-label': 'GitHub 搜索关键词',
          onChange: (event) => setValue(event.target.value),
          onKeyDown: (event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              submit()
            }
          },
        }),
        error
          ? h('p', { className: 'ghs-err', role: 'alert' }, error)
          : h('p', { className: 'ghs-hint', title: preview ? TITLE_PREFIX + preview : '' },
            preview
              ? '会话名：' + TITLE_PREFIX + preview
              : '回车开始 · Esc 关闭'),
        h('div', { className: 'ghs-actions' },
          h('button', {
            type: 'button',
            className: 'ghs-btn',
            disabled: busy,
            onClick: close,
          }, '取消'),
          h('button', {
            type: 'button',
            className: 'ghs-btn ghs-btn-primary',
            disabled: busy || !String(value || '').trim(),
            onClick: submit,
          },
            busy ? h('span', { className: 'ghs-spin ghs-spin-light' }) : null,
            busy ? '开新会话…' : '开始搜索')))

      return h('div', { className: 'ghs-root', ref: rootRef }, chip, dialog)
    }

    return {
      inject: ['slots'],

      /**
       * @param {import('@deepseek-ai/dsh-client-ui-slots').ClientPluginContext} ctx
       */
      apply(ctx) {
        pluginCtx = ctx
        injectStyle()
        ctx.slots.inject('sidebar.footer.action', function* () {
          yield ctx.slots.register({
            name: 'sidebar.footer.action',
            id: 'github-search',
            order: 4,
            label: 'github search',
          }, GithubSearchChip)
        })
      },
    }
  },
})
