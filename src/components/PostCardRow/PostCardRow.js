import "./PostCardRow.css"
import { tagName } from "../../lib/utils"
import { PostCard } from "../PostCard/PostCard"
export class PostCardRow extends HTMLElement {
  static tagName = "x-post-card-row"
  constructor() {
    super()
    this.postData = null
  }

  set data(value) {
    this.postData = value
    if (this.isConnected) {
      this.render()
    }
  }

  get data() {
    return this.postData
  }

  connectedCallback() {
    if (this.postData.length) {
      this.render()
    }
  }

  render() {
    this.innerHTML = `<x-row></x-row>`
    const row = this.querySelector(`[data-component-name="x-row"]`)
    this.postData.forEach(cardData => {
      const col = document.createElement("x-column")
      const card = document.createElement(tagName(PostCard))
      card.data = cardData
      col.appendChild(card)
      row.appendChild(col)
    })
  }
}
