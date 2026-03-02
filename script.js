// 菜单数据与购物车状态管理

// 菜单示例数据（可通过后台管理追加）
const menuData = [
  {
    id: "c1",
    name: "推荐",
    description: "主厨优选 · 今日必点",
    items: [
      {
        id: "r1",
        name: "招牌酱香牛肉",
        price: 58.0,
        desc: "慢火酱卤 4 小时，口感酥而不柴。",
        category: "推荐",
        imageSeed: "beef",
      },
      {
        id: "r2",
        name: "椒麻口水鸡",
        price: 42.0,
        desc: "鸡肉鲜嫩多汁，花椒香气层次丰富。",
        category: "推荐",
        imageSeed: "chicken",
      },
      {
        id: "r3",
        name: "松露虾仁蛋炒饭",
        price: 36.0,
        desc: "泰国香米搭配鲜虾与黑松露香气。",
        category: "主食",
        imageSeed: "rice",
      },
      {
        id: "r4",
        name: "清炖鲍鱼鸡汤",
        price: 88.0,
        desc: "老母鸡文火熬制 6 小时，汤色金黄清亮。",
        category: "汤",
        imageSeed: "soup",
      },
    ],
  },
  {
    id: "c2",
    name: "凉菜",
    description: "开胃小碟 · 清爽不腻",
    items: [
      {
        id: "c2-1",
        name: "陈醋拌黄瓜",
        price: 18.0,
        desc: "爽脆多汁，搭配陈醋与蒜蓉。",
        category: "凉菜",
        imageSeed: "cucumber",
      },
      {
        id: "c2-2",
        name: "川味口蘑木耳",
        price: 26.0,
        desc: "爽脆木耳拌以秘制红油。",
        category: "凉菜",
        imageSeed: "muer",
      },
      {
        id: "c2-3",
        name: "藤椒牛肉片",
        price: 38.0,
        desc: "藤椒与牛肉的微麻清香，极具风味。",
        category: "凉菜",
        imageSeed: "coldbeef",
      },
    ],
  },
  {
    id: "c3",
    name: "热菜",
    description: "热气腾腾 · 家的味道",
    items: [
      {
        id: "c3-1",
        name: "宫保鸡丁",
        price: 38.0,
        desc: "经典川味，酸甜微辣，花生酥香。",
        category: "热菜",
        imageSeed: "gongbao",
      },
      {
        id: "c3-2",
        name: "小炒黄牛肉",
        price: 52.0,
        desc: "鲜嫩牛肉搭配小米辣，香辣过瘾。",
        category: "热菜",
        imageSeed: "beef2",
      },
      {
        id: "c3-3",
        name: "清炒时令蔬菜",
        price: 26.0,
        desc: "少油少盐，保留蔬菜本味与脆度。",
        category: "热菜",
        imageSeed: "veggie",
      },
      {
        id: "c3-4",
        name: "红烧狮子头",
        price: 46.0,
        desc: "肉质松软多汁，汤汁浓郁。",
        category: "热菜",
        imageSeed: "lion",
      },
    ],
  },
  {
    id: "c4",
    name: "汤",
    description: "温润汤羹 · 抚慰身心",
    items: [
      {
        id: "c4-1",
        name: "菌菇炖鸡汤",
        price: 52.0,
        desc: "多种菌菇搭配走地鸡，鲜香回甘。",
        category: "汤",
        imageSeed: "soup2",
      },
      {
        id: "c4-2",
        name: "番茄牛腩汤",
        price: 48.0,
        desc: "番茄的酸香平衡牛腩的醇厚。",
        category: "汤",
        imageSeed: "soup3",
      },
    ],
  },
  {
    id: "c5",
    name: "主食",
    description: "饱腹主食 · 精致可口",
    items: [
      {
        id: "c5-1",
        name: "广式腊味煲仔饭",
        price: 42.0,
        desc: "锅巴焦香，腊味与米饭充分融合。",
        category: "主食",
        imageSeed: "rice2",
      },
      {
        id: "c5-2",
        name: "扬州炒饭",
        price: 32.0,
        desc: "色彩丰富，粒粒分明。",
        category: "主食",
        imageSeed: "rice3",
      },
      {
        id: "c5-3",
        name: "手工葱油拌面",
        price: 24.0,
        desc: "自制葱油与碱水面条的香气搭配。",
        category: "主食",
        imageSeed: "noodle",
      },
    ],
  },
  {
    id: "c6",
    name: "小吃",
    description: "一口一惊喜",
    items: [
      {
        id: "c6-1",
        name: "老上海春卷",
        price: 18.0,
        desc: "外皮酥脆，内馅鲜香。",
        category: "小吃",
        imageSeed: "springroll",
      },
      {
        id: "c6-2",
        name: "糖醋小排",
        price: 32.0,
        desc: "酸甜开胃，小朋友也爱吃。",
        category: "小吃",
        imageSeed: "rib",
      },
      {
        id: "c6-3",
        name: "葱花鸡蛋饼",
        price: 16.0,
        desc: "外脆里软，早餐人气单品。",
        category: "小吃",
        imageSeed: "pancake",
      },
    ],
  },
  {
    id: "c7",
    name: "饮品",
    description: "清爽搭配 · 解腻饮品",
    items: [
      {
        id: "c7-1",
        name: "桂花酸梅汤",
        price: 16.0,
        desc: "自熬酸梅，冰镇解暑，甜而不腻。",
        category: "饮品",
        imageSeed: "drink1",
      },
      {
        id: "c7-2",
        name: "柚子蜜气泡水",
        price: 18.0,
        desc: "微甜微酸，清新解腻。",
        category: "饮品",
        imageSeed: "drink2",
      },
      {
        id: "c7-3",
        name: "普洱热茶（壶）",
        price: 28.0,
        desc: "耐泡回甘，适合饭后慢品。",
        category: "饮品",
        imageSeed: "tea",
      },
    ],
  },
];

// 购物车对象：key 为菜品 id，value 为 { item, quantity }
const cart = {};

// DOM 引用
const categoryTabsEl = document.getElementById("categoryTabs");
const menuContainerEl = document.getElementById("menuContainer");
const cartBadgeEl = document.getElementById("cartBadge");
const totalAmountEl = document.getElementById("totalAmount");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const cartModalCloseBtn = document.getElementById("cartModalCloseBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const payAmountEl = document.getElementById("payAmount");
const continueOrderBtn = document.getElementById("continueOrderBtn");
const confirmOrderBtn = document.getElementById("confirmOrderBtn");
const adminToggleBtn = document.getElementById("adminToggleBtn");
const adminModal = document.getElementById("adminModal");
const adminModalCloseBtn = document.getElementById("adminModalCloseBtn");
const adminCategorySelect = document.getElementById("adminCategory");
const adminNameInput = document.getElementById("adminName");
const adminPriceInput = document.getElementById("adminPrice");
const adminImageInput = document.getElementById("adminImage");
const adminDescInput = document.getElementById("adminDesc");
const adminForm = document.getElementById("adminForm");

// 预览区域 DOM
const previewNameEl = document.getElementById("previewName");
const previewPriceEl = document.getElementById("previewPrice");
const previewDescEl = document.getElementById("previewDesc");
const previewCategoryEl = document.getElementById("previewCategory");

// 当前选中分类 id
let activeCategoryId = menuData[0]?.id || null;

// 工具函数：格式化金额
function formatPrice(value) {
  return `¥${value.toFixed(2)}`;
}

// 工具函数：获取图片地址（支持后台输入自定义图片）
function getImageUrl(item) {
  if (item.imageUrl) {
    return item.imageUrl;
  }
  const seed = item.imageSeed || item.id || "food";
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/200/200`;
}

// 初始化分类 Tab
function renderCategoryTabs() {
  categoryTabsEl.innerHTML = "";
  menuData.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className =
      "category-tab" + (cat.id === activeCategoryId ? " active" : "");
    btn.textContent = cat.name;
    btn.dataset.categoryId = cat.id;
    btn.addEventListener("click", () => {
      activeCategoryId = cat.id;
      renderCategoryTabs();
      renderMenu();
    });
    categoryTabsEl.appendChild(btn);
  });
}

// 渲染菜单列表
function renderMenu() {
  menuContainerEl.innerHTML = "";
  const activeCategory = menuData.find((c) => c.id === activeCategoryId);
  if (!activeCategory) return;

  const sectionEl = document.createElement("section");
  sectionEl.className = "category-section";

  const titleEl = document.createElement("div");
  titleEl.className = "category-title";
  titleEl.innerHTML = `
    <div>
      <div class="category-title-main">${activeCategory.name}</div>
      <div class="category-title-sub">${activeCategory.description || ""}</div>
    </div>
  `;
  sectionEl.appendChild(titleEl);

  const listEl = document.createElement("div");
  listEl.className = "dish-list";

  activeCategory.items.forEach((item) => {
    const quantity = cart[item.id]?.quantity || 0;

    const cardEl = document.createElement("article");
    cardEl.className = "dish-card";
    cardEl.dataset.itemId = item.id;

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "dish-image-wrapper";
    const imgEl = document.createElement("img");
    imgEl.className = "dish-image";
    imgEl.src = getImageUrl(item);
    imgEl.alt = item.name;
    imageWrapper.appendChild(imgEl);

    const infoEl = document.createElement("div");
    infoEl.className = "dish-info";

    const topRow = document.createElement("div");
    topRow.className = "dish-name-price";
    topRow.innerHTML = `
      <span class="dish-name">${item.name}</span>
      <span class="dish-price">${formatPrice(item.price)}</span>
    `;

    const descEl = document.createElement("p");
    descEl.className = "dish-desc";
    descEl.textContent = item.desc || "";

    const actionsEl = document.createElement("div");
    actionsEl.className = "dish-actions";
    actionsEl.innerHTML = `
      <span class="dish-category-tag">${item.category || activeCategory.name}</span>
      <div class="quantity-control" data-item-id="${item.id}">
        <button type="button" class="qty-btn-minus">-</button>
        <span class="qty-value">${quantity}</span>
        <button type="button" class="qty-btn-plus">+</button>
      </div>
    `;

    infoEl.appendChild(topRow);
    infoEl.appendChild(descEl);
    infoEl.appendChild(actionsEl);

    cardEl.appendChild(imageWrapper);
    cardEl.appendChild(infoEl);
    listEl.appendChild(cardEl);
  });

  sectionEl.appendChild(listEl);
  menuContainerEl.appendChild(sectionEl);
}

// 更新购物车状态（加菜 / 减菜）
function updateCart(itemId, delta) {
  // 在菜单中找到对应菜品
  const item =
    menuData
      .flatMap((c) => c.items)
      .find((i) => i.id === itemId) || null;
  if (!item) return;

  const current = cart[itemId]?.quantity || 0;
  const next = current + delta;

  if (next <= 0) {
    delete cart[itemId];
  } else {
    cart[itemId] = { item, quantity: next };
  }

  // 更新 UI
  syncCartToUI(itemId);
}

// 同步购物车到各个 UI 区域
function syncCartToUI(changedItemId) {
  updateHeaderAndBottomBar();
  renderMenu(); // 重新渲染当前分类的数量
  renderCartModalBody();

  // 数量变化的小动画
  if (changedItemId) {
    const controls = document.querySelectorAll(
      `.quantity-control[data-item-id="${changedItemId}"]`
    );
    controls.forEach((ctrl) => {
      ctrl.classList.remove("quantity-bump");
      // 强制回流以重启动画
      void ctrl.offsetWidth;
      ctrl.classList.add("quantity-bump");
    });

    // 购物车抖动
    cartBtn.classList.remove("cart-shake");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("cart-shake");
    setTimeout(() => cartBtn.classList.remove("cart-shake"), 400);
  }
}

// 更新顶部购物车徽标和底部总价
function updateHeaderAndBottomBar() {
  let totalQty = 0;
  let totalPrice = 0;

  Object.values(cart).forEach(({ item, quantity }) => {
    totalQty += quantity;
    totalPrice += item.price * quantity;
  });

  cartBadgeEl.textContent = totalQty;
  totalAmountEl.textContent = formatPrice(totalPrice);
  checkoutBtn.disabled = totalQty === 0;
}

// 渲染购物车弹层内容
function renderCartModalBody() {
  cartItemsContainer.innerHTML = "";

  const entries = Object.values(cart);
  if (!entries.length) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "cart-empty";
    emptyEl.innerHTML = `
      <strong>购物车还是空的</strong>
      <span>先去挑几道喜欢的菜吧～</span>
    `;
    cartItemsContainer.appendChild(emptyEl);

    cartSubtotalEl.textContent = formatPrice(0);
    payAmountEl.textContent = formatPrice(0);
    return;
  }

  let subtotal = 0;

  entries.forEach(({ item, quantity }) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.dataset.itemId = item.id;

    const main = document.createElement("div");
    main.className = "cart-item-main";
    main.innerHTML = `
      <div class="cart-item-name">${item.name}</div>
      <div class="cart-item-meta">
        <span>x${quantity}</span>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
      </div>
    `;

    const side = document.createElement("div");
    side.className = "cart-item-side";

    const actions = document.createElement("div");
    actions.className = "cart-item-actions";
    actions.innerHTML = `
      <button type="button" class="cart-remove-btn">移除</button>
      <div class="quantity-control" data-item-id="${item.id}">
        <button type="button" class="qty-btn-minus">-</button>
        <span class="qty-value">${quantity}</span>
        <button type="button" class="qty-btn-plus">+</button>
      </div>
    `;

    const subtotalEl = document.createElement("div");
    subtotalEl.className = "cart-item-subtotal";
    const itemSubtotal = item.price * quantity;
    subtotal += itemSubtotal;
    subtotalEl.textContent = formatPrice(itemSubtotal);

    side.appendChild(actions);
    side.appendChild(subtotalEl);

    row.appendChild(main);
    row.appendChild(side);

    cartItemsContainer.appendChild(row);
  });

  cartSubtotalEl.textContent = formatPrice(subtotal);
  payAmountEl.textContent = formatPrice(subtotal);
}

// 打开 / 关闭购物车弹层
function openCartModal() {
  renderCartModalBody();
  cartModal.classList.remove("hidden");
  cartModal.setAttribute("aria-hidden", "false");
}

function closeCartModal() {
  cartModal.classList.add("hidden");
  cartModal.setAttribute("aria-hidden", "true");
}

// 打开 / 关闭后台管理弹层
function openAdminModal() {
  // 动态填充分类下拉
  adminCategorySelect.innerHTML = "";
  menuData.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = cat.name;
    adminCategorySelect.appendChild(option);
  });
  adminCategorySelect.value = activeCategoryId || menuData[0]?.id;
  syncAdminPreview();

  adminModal.classList.remove("hidden");
  adminModal.setAttribute("aria-hidden", "false");
}

function closeAdminModal() {
  adminModal.classList.add("hidden");
  adminModal.setAttribute("aria-hidden", "true");
}

// 后台预览联动
function syncAdminPreview() {
  previewNameEl.textContent =
    adminNameInput.value.trim() || "示例菜品";

  const price = parseFloat(adminPriceInput.value);
  previewPriceEl.textContent = !isNaN(price)
    ? formatPrice(price)
    : "¥88.00";

  const desc = adminDescInput.value.trim();
  previewDescEl.textContent =
    desc ||
    "详细介绍会显示在这里，方便客人快速了解菜品特色。";

  const catId = adminCategorySelect.value;
  const category =
    menuData.find((c) => c.id === catId)?.name || "推荐";
  previewCategoryEl.textContent = category;
}

// 处理后台新增菜品
function handleAdminSubmit(event) {
  event.preventDefault();

  const name = adminNameInput.value.trim();
  const price = parseFloat(adminPriceInput.value);
  const imageUrl = adminImageInput.value.trim();
  const desc = adminDescInput.value.trim();
  const categoryId = adminCategorySelect.value;

  if (!name || isNaN(price) || price < 0) {
    alert("请填写完整的菜品名称与正确的价格。");
    return;
  }

  const category = menuData.find((c) => c.id === categoryId);
  if (!category) {
    alert("所选分类不存在，请刷新后重试。");
    return;
  }

  // 为新菜品生成简单 id
  const newId = `${categoryId}-${category.items.length + 1}`;

  const newItem = {
    id: newId,
    name,
    price,
    desc,
    category: category.name,
    imageSeed: newId,
  };

  if (imageUrl) {
    newItem.imageUrl = imageUrl;
  }

  category.items.push(newItem);

  // 如果当前分类就是新增分类，则刷新列表
  if (activeCategoryId === categoryId) {
    renderMenu();
  }

  // 重置表单但保留分类
  adminNameInput.value = "";
  adminPriceInput.value = "";
  adminImageInput.value = "";
  adminDescInput.value = "";
  syncAdminPreview();

  alert("菜品已成功上架（仅本机内存数据，刷新页面后会重置）。");
}

// 提交订单
function confirmOrder() {
  const entries = Object.values(cart);
  if (!entries.length) {
    alert("当前购物车为空，请先选择菜品。");
    return;
  }

  // 这里可以接入真实支付回调或后端下单接口
  alert("订单已提交！感谢光临～");

  // 清空购物车
  Object.keys(cart).forEach((key) => delete cart[key]);
  syncCartToUI();
  closeCartModal();
}

// 绑定事件
function bindEvents() {
  // 菜单区域事件代理（加减按钮）
  menuContainerEl.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    if (
      target.classList.contains("qty-btn-plus") ||
      target.classList.contains("qty-btn-minus")
    ) {
      const control = target.closest(".quantity-control");
      if (!control) return;
      const itemId = control.dataset.itemId;
      if (!itemId) return;

      const delta = target.classList.contains("qty-btn-plus") ? 1 : -1;
      updateCart(itemId, delta);
    }
  });

  // 购物车弹层内的事件代理
  cartItemsContainer.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    const row = target.closest(".cart-item");
    const itemId = row?.dataset.itemId;
    if (!itemId) return;

    if (target.classList.contains("cart-remove-btn")) {
      // 移除菜品
      delete cart[itemId];
      syncCartToUI();
      return;
    }

    if (
      target.classList.contains("qty-btn-plus") ||
      target.classList.contains("qty-btn-minus")
    ) {
      const delta = target.classList.contains("qty-btn-plus") ? 1 : -1;
      updateCart(itemId, delta);
    }
  });

  // 打开 / 关闭购物车
  cartBtn.addEventListener("click", () => {
    if (Object.keys(cart).length === 0) {
      alert("购物车为空，先点几道菜吧～");
      return;
    }
    openCartModal();
  });

  checkoutBtn.addEventListener("click", () => {
    if (checkoutBtn.disabled) return;
    openCartModal();
  });

  cartModalCloseBtn.addEventListener("click", closeCartModal);
  continueOrderBtn.addEventListener("click", closeCartModal);

  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      closeCartModal();
    }
  });

  // 确认订单
  confirmOrderBtn.addEventListener("click", confirmOrder);

  // 后台管理按钮
  adminToggleBtn.addEventListener("click", openAdminModal);
  adminModalCloseBtn.addEventListener("click", closeAdminModal);

  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) {
      closeAdminModal();
    }
  });

  // 后台表单联动与提交
  adminCategorySelect.addEventListener("change", syncAdminPreview);
  adminNameInput.addEventListener("input", syncAdminPreview);
  adminPriceInput.addEventListener("input", syncAdminPreview);
  adminDescInput.addEventListener("input", syncAdminPreview);
  adminForm.addEventListener("submit", handleAdminSubmit);
}

// 初始化入口
function init() {
  renderCategoryTabs();
  renderMenu();
  updateHeaderAndBottomBar();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);

