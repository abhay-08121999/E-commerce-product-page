// Sample product data
// Enhanced product data with better structure
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "electronics",
    price: 99.99,
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.44ciNE8XxJXm84XpFy4NggHaLd?pid=Api&P=0&h=180",
      "https://tse3.mm.bing.net/th/id/OIP.FCB33TXqP_3eepbjjans_AHaHa?pid=Api&P=0&h=180",
    ],
    description: "High-quality wireless headphones with noise cancellation",
  },
  {
    id: 2,
    name: "Smartphone Case",
    category: "electronics",
    price: 19.99,
    images: [
      "https://m.media-amazon.com/images/I/71BFX7f75NL._AC_SL1500_.jpg",
      "https://via.placeholder.com/350x250?text=Case+2",
    ],
    description: "Protective case for your smartphone",
  },
  {
    id: 3,
    name: "Leather Jacket",
    category: "fashion",
    price: 199.99,
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.p4YIKH17Zzhgto2EGayKTQHaJc?pid=Api&P=0&h=180",
      "http://2.bp.blogspot.com/-eTBtffVbkVs/UAlHGRjg_pI/AAAAAAAAAXQ/zUMSDI_AeXk/s1600/148-471PERFECTO.jpg",
    ],
    description: "Premium leather jacket for style and comfort",
  },
  {
    id: 4,
    name: "Running Shoes",
    category: "fashion",
    price: 59.99,
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.VEWStlanZC8j2RvC9xZ8DwHaEL?pid=Api&P=0&h=180",
      "https://via.placeholder.com/350x250?text=Shoes+2",
    ],
    description: "Comfortable running shoes for daily exercise",
  },
  {
    id: 5,
    name: "Science Fiction Novel",
    category: "books",
    price: 14.99,
    images: [
      "https://tse4.mm.bing.net/th/id/OIP.AmGoui5W4AH14uII85WcYgHaLH?pid=Api&P=0&h=180",
      "https://via.placeholder.com/350x250?text=Book+2",
    ],
    description: "Engaging science fiction story",
  },
  {
    id: 6,
    name: "Cooking Recipes",
    category: "books",
    price: 24.99,
    images: [
      "https://tse3.mm.bing.net/th/id/OIP.-8CDy6EhAnKWNlsI0TnfGgHaLH?pid=Api&P=0&h=180",
      "https://via.placeholder.com/350x250?text=Book+4",
    ],
    description: "Collection of delicious recipes",
  },
]

// Enhanced DOM element selection with error handling
const elements = {
  productList: document.getElementById("product-list"),
  filterCategory: document.getElementById("filterCategory"),
  sortBy: document.getElementById("sortBy"),
  searchInput: document.getElementById("searchInput"),
  cartItemsContainer: document.getElementById("cart-items"),
  cartTotal: document.getElementById("cart-total"),
  clearCartBtn: document.getElementById("clear-cart"),
  zoomModal: document.getElementById("zoom-modal"),
  zoomImage: document.getElementById("zoom-image"),
  zoomCloseBtn: document.getElementById("zoom-close"),
  galleryThumbs: document.getElementById("gallery-thumbs"),
}

// Validate that all required elements exist
Object.entries(elements).forEach(([key, element]) => {
  if (!element) {
    console.error(`Required element not found: ${key}`)
  }
})

// Application state
const state = {
  cart: new Map(),
  currentZoomImages: [],
  currentZoomIndex: 0,
  isLoading: false,
}

// Enhanced debounce function with immediate option
function debounce(func, delay, immediate = false) {
  let debounceTimer
  return function executedFunction(...args) {
    const callNow = immediate && !debounceTimer

    clearTimeout(debounceTimer)

    debounceTimer = setTimeout(() => {
      debounceTimer = null
      if (!immediate) func.apply(this, args)
    }, delay)

    if (callNow) func.apply(this, args)
  }
}

// Enhanced product rendering with better error handling and performance
function renderProducts() {
  if (state.isLoading || !elements.productList) return

  state.isLoading = true

  try {
    // Filter products
    const filtered = products.filter((product) => {
      const categoryMatch =
        elements.filterCategory.value === "all" || product.category === elements.filterCategory.value

      const searchVal = elements.searchInput.value.trim().toLowerCase()
      const searchMatch =
        !searchVal ||
        product.name.toLowerCase().includes(searchVal) ||
        product.description?.toLowerCase().includes(searchVal)

      return categoryMatch && searchMatch
    })

    // Sort products
    const sortVal = elements.sortBy.value
    filtered.sort((a, b) => {
      switch (sortVal) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "name-asc":
          return a.name.localeCompare(b.name)
        case "name-desc":
          return b.name.localeCompare(a.name)
        default:
          return 0
      }
    })

    // Use DocumentFragment for better performance
    const fragment = document.createDocumentFragment()

    filtered.forEach((product) => {
      const card = createProductCard(product)
      fragment.appendChild(card)
    })

    // Clear and append all at once
    elements.productList.innerHTML = ""
    elements.productList.appendChild(fragment)

    // Update accessibility
    elements.productList.setAttribute("aria-label", `${filtered.length} products found`)
  } catch (error) {
    console.error("Error rendering products:", error)
    elements.productList.innerHTML = "<p>Error loading products. Please try again.</p>"
  } finally {
    state.isLoading = false
  }
}

// Create product card with enhanced accessibility and error handling
function createProductCard(product) {
  const card = document.createElement("article")
  card.className = "product-card"
  card.setAttribute("data-product-id", product.id)

  const imageContainer = document.createElement("div")
  imageContainer.className = "product-image-container"
  imageContainer.setAttribute("tabindex", "0")
  imageContainer.setAttribute("role", "button")
  imageContainer.setAttribute("aria-label", `View images of ${product.name}`)

  const img = document.createElement("img")
  img.src = product.images[0]
  img.alt = product.name
  img.loading = "lazy" // Lazy loading for better performance

  // Handle image load errors
  img.onerror = function () {
    this.src = "https://via.placeholder.com/350x250?text=Image+Not+Found"
    this.alt = "Image not available"
  }

  imageContainer.appendChild(img)

  const productInfo = document.createElement("div")
  productInfo.className = "product-info"

  productInfo.innerHTML = `
    <h3 class="product-name">${escapeHtml(product.name)}</h3>
    <p class="product-category">${escapeHtml(product.category)}</p>
    <p class="product-price">$${product.price.toFixed(2)}</p>
    <button class="add-cart-btn" type="button" aria-label="Add ${escapeHtml(product.name)} to cart">
      Add to Cart
    </button>
  `

  card.appendChild(imageContainer)
  card.appendChild(productInfo)

  // Enhanced event listeners with error handling
  const addToCartBtn = productInfo.querySelector(".add-cart-btn")
  addToCartBtn.addEventListener("click", (e) => {
    e.preventDefault()
    addToCart(product.id)

    // Visual feedback
    addToCartBtn.textContent = "Added!"
    addToCartBtn.disabled = true
    setTimeout(() => {
      addToCartBtn.textContent = "Add to Cart"
      addToCartBtn.disabled = false
    }, 1000)
  })

  // Image click and keyboard support
  const handleImageInteraction = (e) => {
    if (e.type === "click" || (e.type === "keydown" && (e.key === "Enter" || e.key === " "))) {
      e.preventDefault()
      openZoomGallery(product.images, product.name)
    }
  }

  imageContainer.addEventListener("click", handleImageInteraction)
  imageContainer.addEventListener("keydown", handleImageInteraction)

  return card
}

// Enhanced cart functionality with better state management
function addToCart(productId) {
  try {
    const product = products.find((p) => p.id === productId)
    if (!product) {
      console.error("Product not found:", productId)
      return
    }

    if (state.cart.has(productId)) {
      const item = state.cart.get(productId)
      state.cart.set(productId, { ...item, qty: item.qty + 1 })
    } else {
      state.cart.set(productId, { ...product, qty: 1 })
    }

    renderCart()

    // Save to localStorage for persistence
    saveCartToStorage()
  } catch (error) {
    console.error("Error adding to cart:", error)
  }
}

// Enhanced cart rendering with better performance
function renderCart() {
  if (!elements.cartItemsContainer || !elements.cartTotal) return

  try {
    const fragment = document.createDocumentFragment()
    let total = 0

    state.cart.forEach((item) => {
      const itemTotal = item.price * item.qty
      total += itemTotal

      const li = document.createElement("li")
      li.setAttribute("data-id", item.id)
      li.innerHTML = `
        <span class="cart-item-info">
          <strong>${escapeHtml(item.name)}</strong><br>
          <small>Qty: ${item.qty} × $${item.price.toFixed(2)} = $${itemTotal.toFixed(2)}</small>
        </span>
        <span class="cart-item-controls">
          <button type="button" aria-label="Decrease quantity of ${escapeHtml(item.name)}" class="decrease">-</button>
          <span class="quantity" aria-label="Quantity">${item.qty}</span>
          <button type="button" aria-label="Increase quantity of ${escapeHtml(item.name)}" class="increase">+</button>
          <button type="button" aria-label="Remove ${escapeHtml(item.name)} from cart" class="remove">×</button>
        </span>
      `
      fragment.appendChild(li)
    })

    elements.cartItemsContainer.innerHTML = ""
    elements.cartItemsContainer.appendChild(fragment)
    elements.cartTotal.textContent = total.toFixed(2)

    // Update cart accessibility
    const itemCount = state.cart.size
    elements.cartItemsContainer.setAttribute(
      "aria-label",
      `Shopping cart with ${itemCount} ${itemCount === 1 ? "item" : "items"}`,
    )
  } catch (error) {
    console.error("Error rendering cart:", error)
  }
}

// Enhanced quantity update with validation
function updateQuantity(productId, newQty) {
  try {
    const numericId = Number.parseInt(productId)
    const numericQty = Number.parseInt(newQty)

    if (isNaN(numericId) || isNaN(numericQty)) {
      console.error("Invalid product ID or quantity")
      return
    }

    if (numericQty < 1) {
      state.cart.delete(numericId)
    } else if (numericQty > 99) {
      // Prevent excessive quantities
      console.warn("Maximum quantity is 99")
      return
    } else {
      const item = state.cart.get(numericId)
      if (item) {
        state.cart.set(numericId, { ...item, qty: numericQty })
      }
    }

    renderCart()
    saveCartToStorage()
  } catch (error) {
    console.error("Error updating quantity:", error)
  }
}

// Enhanced zoom gallery with better keyboard navigation
function openZoomGallery(images, productName = "") {
  if (!images || images.length === 0 || !elements.zoomModal) return

  try {
    state.currentZoomImages = images
    state.currentZoomIndex = 0

    updateZoomImage()
    elements.zoomModal.classList.remove("hidden")
    elements.zoomModal.setAttribute("aria-label", `Image gallery for ${productName}`)

    // Focus management
    elements.zoomCloseBtn.focus()

    renderThumbnails()

    // Trap focus within modal
    trapFocus(elements.zoomModal)
  } catch (error) {
    console.error("Error opening zoom gallery:", error)
  }
}

function updateZoomImage() {
  if (!elements.zoomImage || !state.currentZoomImages[state.currentZoomIndex]) return

  const currentImage = state.currentZoomImages[state.currentZoomIndex]
  elements.zoomImage.src = currentImage
  elements.zoomImage.alt = `Product image ${state.currentZoomIndex + 1} of ${state.currentZoomImages.length}`
}

function renderThumbnails() {
  if (!elements.galleryThumbs) return

  const fragment = document.createDocumentFragment()

  state.currentZoomImages.forEach((src, idx) => {
    const thumb = document.createElement("img")
    thumb.src = src
    thumb.alt = `Thumbnail ${idx + 1}`
    thumb.className = idx === state.currentZoomIndex ? "active" : ""
    thumb.setAttribute("tabindex", "0")
    thumb.setAttribute("role", "tab")
    thumb.setAttribute("aria-selected", idx === state.currentZoomIndex)

    const handleThumbInteraction = (e) => {
      if (e.type === "click" || (e.type === "keydown" && (e.key === "Enter" || e.key === " "))) {
        e.preventDefault()
        state.currentZoomIndex = idx
        updateZoomImage()
        renderThumbnails()
      }
    }

    thumb.addEventListener("click", handleThumbInteraction)
    thumb.addEventListener("keydown", handleThumbInteraction)

    fragment.appendChild(thumb)
  })

  elements.galleryThumbs.innerHTML = ""
  elements.galleryThumbs.appendChild(fragment)
}

// Enhanced modal close functionality
function closeZoomModal() {
  if (!elements.zoomModal) return

  elements.zoomModal.classList.add("hidden")
  state.currentZoomImages = []
  state.currentZoomIndex = 0

  if (elements.zoomImage) elements.zoomImage.src = ""
  if (elements.galleryThumbs) elements.galleryThumbs.innerHTML = ""

  // Return focus to the trigger element
  const activeCard = document.querySelector(".product-card:focus-within")
  if (activeCard) {
    const imageContainer = activeCard.querySelector(".product-image-container")
    if (imageContainer) imageContainer.focus()
  }
}

// Utility functions
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}

function saveCartToStorage() {
  try {
    const cartArray = Array.from(state.cart.entries())
    localStorage.setItem("ecommerce-cart", JSON.stringify(cartArray))
  } catch (error) {
    console.warn("Could not save cart to localStorage:", error)
  }
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("ecommerce-cart")
    if (saved) {
      const cartArray = JSON.parse(saved)
      state.cart = new Map(cartArray)
      renderCart()
    }
  } catch (error) {
    console.warn("Could not load cart from localStorage:", error)
  }
}

function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  )
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  element.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus()
          e.preventDefault()
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus()
          e.preventDefault()
        }
      }
    }
  })
}

// Enhanced event listeners with better error handling
function initializeEventListeners() {
  // Search input with debouncing
  if (elements.searchInput) {
    elements.searchInput.addEventListener("input", debounce(renderProducts, 300))
  }

  // Filter and sort controls
  if (elements.filterCategory) {
    elements.filterCategory.addEventListener("change", renderProducts)
  }

  if (elements.sortBy) {
    elements.sortBy.addEventListener("change", renderProducts)
  }

  // Cart item controls with event delegation
  if (elements.cartItemsContainer) {
    elements.cartItemsContainer.addEventListener("click", (e) => {
      const target = e.target
      const li = target.closest("li")
      if (!li) return

      const productId = Number.parseInt(li.dataset.id)
      const currentItem = state.cart.get(productId)
      if (!currentItem) return

      if (target.classList.contains("decrease")) {
        updateQuantity(productId, currentItem.qty - 1)
      } else if (target.classList.contains("increase")) {
        updateQuantity(productId, currentItem.qty + 1)
      } else if (target.classList.contains("remove")) {
        state.cart.delete(productId)
        renderCart()
        saveCartToStorage()
      }
    })
  }

  // Clear cart button
  if (elements.clearCartBtn) {
    elements.clearCartBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear your cart?")) {
        state.cart.clear()
        renderCart()
        saveCartToStorage()
      }
    })
  }

  // Modal controls
  if (elements.zoomCloseBtn) {
    elements.zoomCloseBtn.addEventListener("click", closeZoomModal)
  }

  if (elements.zoomModal) {
    elements.zoomModal.addEventListener("click", (e) => {
      if (e.target === elements.zoomModal) closeZoomModal()
    })
  }

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !elements.zoomModal.classList.contains("hidden")) {
      closeZoomModal()
    }

    // Arrow key navigation in zoom modal
    if (!elements.zoomModal.classList.contains("hidden")) {
      if (e.key === "ArrowLeft" && state.currentZoomIndex > 0) {
        state.currentZoomIndex--
        updateZoomImage()
        renderThumbnails()
      } else if (e.key === "ArrowRight" && state.currentZoomIndex < state.currentZoomImages.length - 1) {
        state.currentZoomIndex++
        updateZoomImage()
        renderThumbnails()
      }
    }
  })
}

// Initialize the application
function init() {
  try {
    loadCartFromStorage()
    initializeEventListeners()
    renderProducts()
    renderCart()

    console.log("E-commerce app initialized successfully")
  } catch (error) {
    console.error("Error initializing app:", error)
  }
}

// Start the application when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init)
} else {
  init()
}
