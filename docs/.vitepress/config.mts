import { defineConfig } from 'vitepress'
import llmstxt from 'vitepress-plugin-llms'
import type { Plugin } from 'vite'

// 页面里的 `{{ $frontmatter.xxx }}` 由 Vue 渲染时才替换，给 LLM 的 .md 里会原样留下模板。
// 在 llmstxt 收集原文之前先把它们换成 frontmatter 里的实际值（渲染结果不变）。
function inlineFrontmatterVars(): Plugin {
  return {
    name: 'awmc:inline-frontmatter-vars',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.md') || !code.includes('$frontmatter.')) return null
      const fm = code.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      if (!fm) return null
      const vars: Record<string, string> = {}
      for (const line of fm[1].split(/\r?\n/)) {
        const m = line.match(/^([A-Za-z_]\w*):\s*['"]?([^'"#]+?)['"]?\s*$/)
        if (m) vars[m[1]] = m[2]
      }
      return code.replace(/\{\{\s*\$frontmatter\.(\w+)\s*\}\}/g, (all, key) => vars[key] ?? all)
    }
  }
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "AWMC Bot & Services",
  description: "AWMC Bot 及其相关服务的官方帮助文档",
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }], // 这里引用 public 目录下的 favicon.ico
    [
      'script',
      { 
        async: '', 
        defer: '', 
        src: 'https://s.awmc.cc/script.js', 
        'data-website-id': '0f856a4e-ed22-4f01-9071-74c373477974',
        'data-performance': 'true'
      }
    ],
    [
      'script',
      {
        defer: '',
        src: 'https://s.awmc.cc/recorder.js',
        'data-website-id': '0f856a4e-ed22-4f01-9071-74c373477974',
        'data-sample-rate': '0.15',
        'data-mask-level': 'moderate',
        'data-max-duration': '300000'
      }
    ],
    [
      'script',
      {
        src: '//js.llk.hk',
        'data-site-id': '4f76f700',
        async: ''
      }
    ],
    [
      'script',
      {},
      `if(location.hostname.endsWith('awmc.cc')){document.addEventListener('DOMContentLoaded',function(){var t=setInterval(function(){var f=document.querySelector('.VPFooter');if(!f)return;clearInterval(t);var d=document.createElement('div');d.style.cssText='margin-top:8px;text-align:center;font-size:12px';d.innerHTML='<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener" style="color:var(--vp-c-text-2);text-decoration:none">晋ICP备2025069504号-7</a><span style="margin:0 4px;color:var(--vp-c-text-3)">|</span><img src="/images/gongan.png" alt="" style="width:14px;height:14px;vertical-align:middle;margin-right:2px"/><a href="https://beian.mps.gov.cn/#/query/webSearch?code=14070302000140" target="_blank" rel="noopener" style="color:var(--vp-c-text-2);text-decoration:none">晋公网安备14070302000140号</a>';f.querySelector('.container').appendChild(d)},200)})}`
    ]
  ],

  // 给 LLM 用的纯文本版本：/llms.txt、/llms-full.txt，以及每个页面对应的 .md 原文。
  // 英文页是中文页的镜像，只生成单页 .md（供英文页的「复制 / 在 AI 中打开」使用），
  // 不放进 llms.txt / llms-full.txt，免得同样的内容喂两遍。
  vite: {
    plugins: [
      inlineFrontmatterVars(),
      llmstxt({
        domain: 'https://wiki.awmc.team',
        title: 'AWMC Bot & Services',
        description: 'AWMC Bot（舞萌 DX 查分 QQ 机器人）及其相关服务（谱面下载站、谱面预览、开发者 API）的官方帮助文档',
        ignoreFilesPerOutput: {
          llmsTxt: ['en/**', 'en/index.md'],
          llmsFullTxt: ['en/**', 'en/index.md']
        }
      })
    ]
  },

  sitemap: {
    hostname: 'https://wiki.awmc.team' // 开启 Sitemap 自动生成功能
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        lastUpdatedText: '最后更新于',
        outline: {
          level: [2, 6],
          label: '本页大纲'
        },
        editLink: {
          pattern: 'https://github.com/Michaelwucoc/awmc-wiki/edit/main/docs/:path', // 记得改成你自己的仓库地址！
          text: '在 GitHub 上编辑此页'
        },
        nav: [
          { text: '首页', link: '/' },
          { text: '27.02.00 更新说明', link: '/guide/release-27' },
          { text: '帮助文档', link: '/guide/introduction' },
          { text: '🎁 邀请有礼', link: '/guide/bot/invite' },
          { text: '开发指南', link: '/dev/' },
          { text: 'API 调试', link: '/dev/api-docs' },
          { text: '📮 问题反馈', link: 'https://bbs.wmc.pub/issues/' }
        ],
        sidebar: {
          '/guide/': [
            {
              text: '📖 基础指南',
              items: [
                { text: 'AWMC 是什么?', link: '/guide/introduction' },
                { text: '快速开始', link: '/guide/getting-started' },
                { text: '27.02.00 更新说明', link: '/guide/release-27' },
                { text: '更新日志', link: '/guide/update' }
              ]
            },
            {
              text: '📜 社区规范',
              items: [
                { text: '交流群群规', link: '/guide/group-rules' }
              ]
            },
            {
              text: '🤖 AWMC BOT',
              items: [
                {text: '服务协议与隐私政策', link: '/guide/bot/terms'},
                { text: '基础教程', link: '/guide/bot/intro' },
                { text: '指令帮助', link: '/guide/bot/advanced' },
                { text: '赛季通行证与新玩法', link: '/guide/bot/season-pass' },
                { text: '术语解释', link: '/guide/bot/explain' },
                { text: '🏆 KOA 比赛报名与投稿', link: '/guide/bot/koa' },
                { text: '手元分析 · 3 分钟上手', link: '/guide/bot/handcam-start' },
                { text: '手元分析', link: '/guide/bot/handcam' },
                { text: '谱面配置标签', link: '/guide/bot/chart-tags' },
                { text: '指令调用', link: '/guide/bot/commands'},
                { text: '@ 艾薇：AI 助理', link: '/guide/bot/assistant'},
                { text: 'Phigros 查分', link: '/guide/bot/phigros' },
                { text: '炒 BREAK 股市', link: '/guide/bot/stock' },
                { text: '年度回顾与成就墙', link: '/guide/bot/annual' },
                { text: '🎄 圣诞树与 AWMC 收藏品', link: '/guide/bot/wardrobe' },
                { text: '邀请推广与新人福利', link: '/guide/bot/invite' },
                { text: '授权获取', link: '/guide/bot/verify'},
                { text: '群管理后台', link: '/guide/bot/group-console'},
                { text: '运行状态自检', link: '/guide/bot/botstatus'},
                { text: '📮 反馈问题与建议', link: '/guide/bot/feedback'},
              ]
            },
            {
              text: '🎵 谱面下载站',
              items: [
                { text: 'AstroDX 导入教程', link: '/guide/astrodx' },
                { text: '下载站问题反馈', link: 'https://bbs.wmc.pub/issues/new?project_id=11' }
              ]
            },
            {
              text: '❤️ 赞助支持',
              items: [
                { text: '赞助支持', link: '/sponsor' }
              ]
            }
          ],
          '/sponsor': [
            {
              text: '❤️ 赞助支持',
              items: [
                { text: '赞助支持', link: '/sponsor' }
              ]
            }
          ],
          '/dev/': [
            {
              text: '💻 开发者中心',
              items: [
                { text: '开发概览', link: '/dev/' },
                { text: 'Swagger UI', link: '/dev/api-docs' },
              ]
            },
            {
              text: '📊 舞萌状态',
              items: [
                {text: '舞萌状态API（已废弃）', link: '/dev/status-api'},
              ]
            },
            {
              text: '🔧 AWMC API',
              items: [
                {text: 'AWMC 功能 API', link: '/dev/awmc-api'},
                {text: 'AWMCNET Bot API', link: '/dev/awmcnet-api'},
                {text: '配额与限流', link: '/dev/quota'},
                {text: 'Assets 静态资源 & 谱面资源 API', link: '/dev/assets-api'}
              ]
            },
            {
              text: '🎵 谱面预览',
              items: [
                { text: '谱面预览', link: '/dev/chart-preview' },
                { text: '谱面评价与分析 API', link: '/dev/chart-preview-api' }
              ]
            },
            {
              text: '🤖 AI 与 LLM',
              items: [
                { text: 'AI 问答与 llms.txt', link: '/dev/llms' }
              ]
            }
          ]
        }
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        lastUpdatedText: 'Last Updated',
        outline: {
          level: [2, 6],
          label: 'On this page'
        },
        editLink: {
          pattern: 'https://github.com/Michaelwucoc/awmc-wiki/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        },
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Feedback', link: 'https://bbs.wmc.pub/issues/' },
          { text: '27.02.00 Release Notes', link: '/en/guide/release-27' },
          { text: 'Guide', link: '/en/guide/introduction' },
          { text: 'Dev', link: '/en/dev/' },
          { text: 'API Reference', link: '/en/dev/api-docs' }
        ],
        sidebar: {
          '/en/guide/': [
            {
              text: '📖 Guide',
              items: [
                { text: 'What is AWMC?', link: '/en/guide/introduction' },
                { text: 'Getting Started', link: '/en/guide/getting-started' },
                { text: '27.02.00 Release Notes', link: '/en/guide/release-27' },
                { text: 'Changelog', link: '/en/guide/update' }
              ]
            },
            {
              text: '📜 Community Rules',
              items: [
                { text: 'Group Rules', link: '/en/guide/group-rules' }
              ]
            },
            {
              text: '🤖 AWMC BOT',
              items: [
                { text: 'Terms of Service & Privacy', link: '/en/guide/bot/terms' },
                { text: 'Basic Tutorial', link: '/en/guide/bot/intro' },
                { text: 'Command Reference', link: '/en/guide/bot/advanced' },
                { text: 'Season Pass & New Games', link: '/en/guide/bot/season-pass' },
                { text: 'Terminology', link: '/en/guide/bot/explain' },
                { text: '🏆 KOA Tournament', link: '/en/guide/bot/koa' },
                { text: 'Commands', link: '/en/guide/bot/commands' },
                { text: '@Awi: AI Assistant', link: '/en/guide/bot/assistant' },
                { text: 'Phigros Lookup', link: '/en/guide/bot/phigros' },
                { text: 'Authorization', link: '/en/guide/bot/verify' },
                { text: 'Group Console', link: '/en/guide/bot/group-console' },
                { text: 'Status Self-check', link: '/guide/bot/botstatus' },
                { text: '📮 Feedback', link: '/en/guide/bot/feedback' }
              ]
            },
            {
              text: '🎵 Chart Downloads',
              items: [
                { text: 'Importing into AstroDX', link: '/en/guide/astrodx' }
              ]
            },
            {
              text: '❤️ Sponsor',
              items: [
                { text: 'Sponsor AWMC', link: '/en/sponsor' }
              ]
            }
          ],
          '/en/sponsor': [
            {
              text: '❤️ Sponsor',
              items: [
                { text: 'Sponsor AWMC', link: '/en/sponsor' }
              ]
            }
          ],
          '/en/dev/': [
            {
              text: '💻 Developer Center',
              items: [
                { text: 'Dev Overview', link: '/en/dev/' },
                { text: 'Swagger UI', link: '/en/dev/api-docs' }
              ]
            },
            {
              text: '📊 Status',
              items: [
                { text: 'Status API (Deprecated)', link: '/en/dev/status-api' }
              ]
            },
            {
              text: '🔧 AWMC API',
              items: [
                { text: 'AWMC Public API', link: '/en/dev/awmc-api' },
                { text: 'AWMCNET Bot API', link: '/en/dev/awmcnet-api' },
                { text: 'Quotas and Rate Limits', link: '/en/dev/quota' },
                { text: 'Assets & Chart Resource API', link: '/en/dev/assets-api' }
              ]
            },
            {
              text: '🎵 Chart Preview',
              items: [
                { text: 'Chart Preview', link: '/en/dev/chart-preview' },
                { text: 'Chart Review & Analysis API', link: '/en/dev/chart-preview-api' }
              ]
            },
            {
              text: '🤖 AI & LLMs',
              items: [
                { text: 'Ask AI & llms.txt', link: '/en/dev/llms' }
              ]
            }
          ]
        }
      }
    }
  },

  themeConfig: {
    search: {
      provider: 'local'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Michaelwucoc/awmc-wiki' },
      { icon: 'maildotru', link: 'mailto:3801477277@qq.com' },
      { icon: 'discourse', link: 'https://bbs.wmc.pub' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present AWMC'
    }
  }
})
