export const cookieData = [
  {
    title: "您的 Cookie 偏好設定",
    text: "我們使用不同類型的 Cookies 來優化您在我們的網站上的體驗，點擊下面類別以了解其目的與更多訊息。<br>您可以選擇允許的 Cookies 類型，也可以隨時更改您的偏好設定。<br>提醒您，停用 Cookies 可能會影響您在網站上的體驗，您可以瀏覽我們的隱私權政策，進一步了解我們如何使用 Cookie。",
    options: [
      {
        key: "required",
        title: "必要",
        text: "這些 Cookies 對於支持核心網站功能（例如提供安全登錄）至關重要。",
        disabled: true,
        data: {
          items: [
            {
              main: "第一方 Cookie 提供商",
              text: "第一方 cookies 由用戶訪問的網站（即主機域名）設置。網站通常使用第一方 cookies 用於跟踪訪客在網站上的行為並個性化他們在網站上的瀏覽體驗以及個性化他們的瀏覽體驗。",
              list: [
                {
                  title: "PHPSESSID",
                  text: "php用來辨識用戶的session id",
                },
                {
                  title: "XSRF-TOKEN",
                  text: "網站防止 CSRF（Cross-Site Request Forgery，跨站請求偽造）攻擊 的 token",
                },
                {
                  title: "web_session",
                  text: "網站用來辨識用戶的session id",
                },
              ],
            },
          ],
        },
      },
      {
        key: "analytics",
        title: "分析與自訂",
        text: "這些 Cookies 分析網站優化的使用情況。",
        notice: "我們將無法分析您的網站使用情況，以提供自定義內容",
        disabled: false,
        data: {
          // notice: "",
          items: [
            {
              main: "第三方 Cookie 提供商",
              text: "第三方 cookies 是由其他第三方實體放置在網站上，而不是網站本身，即使用者在地址欄中看到的網域以外的域名。第三方 cookies 通常跟踪訪客在網站之間的行為，通常用於針對性廣告目的。",
              list: [
                {
                  title: "Youtube",
                  text: "https://www.youtube.com/",
                  detail: [
                    {
                      title: "YSC",
                      text: "用於追蹤影片播放會話（Session cookie），不含個資但可識別單次觀看。",
                      typeTitle: "時間 / 類型",
                      typeDesc: "session",
                    },
                    {
                      title: "__Secure-YNID",
                      typeTitle: "時間 / 類型",
                      typeDesc: "6 個月",
                    },
                    {
                      title: "__Secure-ROLLOUT_TOKEN",
                      text: "用於 YouTube / Google 功能的「版本滾動 / 測試功能控制」（feature rollout / A/B 測試控制）",
                      typeTitle: "時間 / 類型",
                      typeDesc: "6 個月",
                    },
                    {
                      title: "VISITOR_INFO1_LIVE",
                      text: "用於衡量使用者的網路頻寬 / 判斷是否使用新版或舊版 YouTube 播放器介面，以及某些 YouTube 服務中用於觀察使用者設備 / 流量能力",
                      typeTitle: "時間 / 類型",
                      typeDesc: "6 個月",
                    },
                    {
                      title: "VISITOR_PRIVACY_METADATA",
                      text: "用來儲存使用者在當前網域（domain）上對 cookie 同意 / 隱私設定狀態的元資料（metadata）",
                      typeTitle: "時間 / 類型",
                      typeDesc: "6 個月",
                    },
                    {
                      title: "__Secure-YEC",
                      text: "用於檢測濫用、廣告欺詐、Bot 偵測，以及改善 YouTube 服務（如與影片播放／嵌入有關的分析或問題偵測）",
                      typeTitle: "時間 / 類型",
                      typeDesc: "13 個月",
                    },
                  ],
                },
                {
                  title: "Vimeo",
                  text: "https://vimeo.com/",
                  // detail: [
                  // ],
                },
                {
                  title: "Tiktok",
                  text: "https://www.tiktok.com/zh-Hant-TW/",
                  // detail: [
                  // ],
                },
              ],
            },
          ]
        }
      },
      {
        key: "functionality",
        title: "性能與功能",
        text: "這些 Cookies 有助於測量和分析，以改善瀏覽體驗",
        disabled: false,
      },
      {
        key: "advertising",
        title: "廣告",
        text: "這些 Cookies 有助於提供與您相關的廣告內容",
        disabled: false,
      },
    ],
  },
]