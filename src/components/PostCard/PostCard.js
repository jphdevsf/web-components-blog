import "./PostCard.css"

export class PostCard extends HTMLElement {
  static tagName = "x-post-card"
  constructor() {
    super()
    this.dataVal = null
  }

  set data(value) {
    this.dataVal = value
    if (this.isConnected) {
      this.render()
    }
  }

  get data() {
    return this.dataVal
  }

  connectedCallback() {
    if (this.dataVal) {
      this.render()
    } else {
      this.renderSkeleton()
    }
  }

  renderSkeleton() {
    this.innerHTML = `
          <span class="card loading" style="display: block; aspect-ratio: 9 / 14;">
          </span>
    `
  }

  render() {
    const { dataVal } = this
    this.innerHTML = `
        <a class="card" href="/post/${dataVal.slug}">
            <x-image alt="${dataVal.primaryImageAlt}" src="${dataVal.primaryImage}" size="card"></x-image>
            <span>
                <h2>${dataVal.title}</h2>
                <p>${dataVal.excerpt}</p>
            </span>
        </a>
        `
  }
}
