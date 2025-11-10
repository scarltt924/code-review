import { cookieData } from "./cookieData"
import Cookies from "js-cookie"
import { toBackend } from "@/commons/methods";
import {
  methods
} from "@/commons"

const cookieSetting = {}

// 簡易版 cookie 設定
cookieSetting.cookiePolicy = () => {
  const $cookiePolicy = $(".cookie-check"); 
  if (!$cookiePolicy.length) return;
  
  const $agreeBtn = $cookiePolicy.find(".agree");
  const $closeBtn = $cookiePolicy.find(".close");

  const firstEnterDetect = () => {
    // 請記得更改 cookie 存入的值
    const agreeLocal = localStorage.getItem("frameworkCookie-agree");
    const agreeSession = sessionStorage.getItem("frameworkCookie-agree");
  
    if (agreeLocal !== "true" && agreeSession !== "false") {
      $cookiePolicy.addClass("first-enter");
      setTimeout(() => {
        $cookiePolicy.addClass("show");
      }, 800);
    }
  };
  
  // 點擊事件
  const clickEvent = () => {
    $agreeBtn.on("click", () => {
      $cookiePolicy.addClass("agree");
      localStorage.setItem("frameworkCookie-agree", "true");
    });
  
    $closeBtn.on("click", () => {
      $cookiePolicy.addClass("hidden");
      sessionStorage.setItem("frameworkCookie-agree", "false");
    });
  };

  // 執行事件
  firstEnterDetect();
  clickEvent();
};

// 進階版 cookie 設定
// 產資料結構
cookieSetting.dataAppend = () => {
  const $block = $(".cookie-settingBlock")
  if (!$block.length) return

  const data = cookieData[0]
  const $step1 = $(".setting-container[data-step='1']")
  const $step2 = $(".setting-container[data-step='2']")

  // step1
  const htmlStep1 = data.options.map((opt, i) => {
    return `
      <div class="item" data-index="${i}">
        <div class="left">
          <div class="checkbox ${opt.disabled ? " disabled" : ""}">
            <div class="input-wrap">
              <input type="checkbox" id="s1-check-${i}" ${opt.disabled ? "checked" : ""} ${opt.disabled ? "disabled" : ""} data-name="${opt.key}">
              <div class="fake-checkbox"><i class="icon-check"></i></div>
            </div>
            <label for="s1-check-${i}"><span>${opt.title}</span></label>
          </div>
          <div class="desc">
            <div class="text">${opt.text}</div>
            ${opt.notice ? `
              <div class="notice">
                <div class="icon"><i class="icon-notice"></i></div>
                <span>${opt.notice}</span>
              </div>` : ""}
          </div>
        </div>
        <div class="right">
          <div class="switch-box ${opt.disabled ? " disabled" : ""}">
            <input type="checkbox" hidden id="s1-switch-${i}" ${opt.disabled ? "checked" : ""} ${opt.disabled ? "disabled" : ""} data-name="${opt.key}">
            <label class="switch" for="s1-switch-${i}"></label>
          </div>
          <div class="icon" data-open><i class="icon-arrow"></i></div>
        </div>
      </div>
    `
  }).join("")
  $step1.find(".content-block").html(htmlStep1)

  // step2：點擊打開
  $("[data-open]").on("click", function () {
    const key = $(this).closest(".item").data("index")
    const opt = data.options[i]
    const items = opt.data?.items || []

    // 上方內容
    const htmlStep2Top = `
      <div class="box">
        <div class="left">
          <div class="checkbox ${opt.disabled ? " disabled" : ""}">
            <div class="input-wrap">
              <input type="checkbox" id="s2-check-${key}" ${opt.disabled ? "checked" : ""} ${opt.disabled ? "disabled" : ""} data-name="${opt.key}">
              <div class="fake-checkbox"><i class="icon-check"></i></div>
            </div>
            <label for="s2-check-${key}"><span>${opt.title}</span></label>
          </div>
        </div>
        <div class="right">
          <div class="switch-box ${opt.disabled ? " disabled" : ""}">
            <input type="checkbox" hidden id="s2-switch-${key}" ${opt.disabled ? "checked" : ""} ${opt.disabled ? "disabled" : ""} data-name="${opt.key}">
            <label class="switch" for="s2-switch-${key}"></label>
          </div>
        </div>
      </div>
      <div class="desc">
        <div class="text">${opt.text || ""}</div>
        ${opt.notice ? `<div class="notice"><div class="icon"><i class="icon-notice"></i></div><span>${opt.notice}</span></div> ` : ""}
      </div>
    `
    // 下方內容
    const htmlStep2bottom = items.length > 0 ? items.map(i => `
      <div class="item">
        <div class="list"><div class="main">${i.main}</div><div class="text">${i.text}</div></div>
        ${
          (i.list || []).map(li =>
            (li.detail && li.detail.length)
              ? `
                <div class="list collapseItem" data-collapse>
                  <div class="title collapseTitle" data-collapse-click>
                    <div class="icon"><i class="icon-arrow"></i></div>
                    <span>${li.title || ""}</span>
                  </div>
                  ${li.text ? `<div class="text">${li.text}</div>` : ""}
                  <div class="list-detail collapseBox" data-collapse-content>
                    <div class="innerBox">
                      <div class="content">
                        ${
                          li.detail.map(d => `
                            <div class="li">
                              <div class="title">${d.title || ""}</div>
                              ${d.text ? `<div class="text">${d.text}</div>` : ""}
                              <div class="flex">
                                <div class="text bold">${d.typeTitle || ""}</div>
                                <div class="text">${d.typeDesc || ""}</div>
                              </div>
                            </div>
                          `).join("")
                        }
                      </div>
                    </div>
                  </div>
                </div>
              `
              : `
                <div class="list">
                  <div class="title">${li.title || ""}</div>
                  <div class="text">${li.text || ""}</div>
                </div>
              `
          ).join("")
        }
      </div>
      `).join("") : `<div class="item"><div class="text">此分類目前沒有詳細資料。</div></div>`
      
      // append
      $step2.find(".top-block").html(htmlStep2Top)
      $step2.find(".content-block").html(htmlStep2bottom)
      // 跳下一頁
      cookieSetting.changePage(true)
      // 結構產出後重跑 collapse
      methods.collapseEvent('[data-collapse-click]', '[data-collapse]', false, true)
    })

  // 開關同步
  $(document).on('change', 'input[type="checkbox"][data-name]:not(:disabled)', function () {
    const key = $(this).data('name')
    const val = $(this).prop('checked')

    $(`input[type="checkbox"][data-name="${key}"]`).prop('checked', val)
  })
}

// 換頁
cookieSetting.changePage = (type = true) => {
  const $step = $('[step-active]')
  let step = Number($step.attr('step-active'));

  if (type) step += 1
  else step -= 1

  step = step < 1 ? 1 : step > 3 ? 3 : step

  $step.attr('step-active', step);

  // 移除 show class
  $('[data-step]').removeClass('show');
  // data-step 監聽 transitionend
  $('[data-step]').off('transitionend webkitTransitionEnd oTransitionEnd').on('transitionend webkitTransitionEnd oTransitionEnd', function() {
    const $this = $(this);

    if (!$this.hasClass('show')) {
      $this.removeClass('active');

      $(`[data-step="${step}"]`).addClass('active');
      setTimeout(() => {
        $(`[data-step="${step}"]`).addClass('show');
      }, 100)
    }
  });
}

// 存 cookie
cookieSetting.cookie = (el) => {
  // 全關
  const allOff = {
    close: 1,
  }

  // 部分關
  const partial = {
    close: 0,
    youtube: { close: 1 },
    vimeo:   { close: 0 },
    tiktok:  { close: 0 },
  }

  Cookies.set('_wd', JSON.stringify(partial), {
    // 0:部分開啟, 1:全關
    close: 0, 
    // 必要（永遠開）
    required: { 
      close: 0 
    },
    // 分析與自訂
    analytics: { 
      close: 1, 
    },
    // 性能與功能
    functionality: { 
      close: 0, 
    },
    // 廣告
    advertising: { 
      close: 1, 
    },
  })

  const raw = Cookies.get('_wd')
  const value = raw ? JSON.parse(raw) : null
}

// 傳全域
toBackend({
  cookieChangePage: (el) => cookieSetting.changePage(el)
});

cookieSetting.init = () => {
  cookieSetting.cookiePolicy();
  cookieSetting.dataAppend();
}

$(async () => {
  cookieSetting.init();
  // cookieSetting.cookie();
});
