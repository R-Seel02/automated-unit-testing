class MessageBoard {
  constructor (offering) {
    this.offering = offering
    this.messages = []
  }

  post (contributor, text) {
    this.messages.push({ author: contributor.userName, text })
  }

  display () {
    return this.messages
      .map(({ author, text }) => `${author}: ${text}`)
      .join('\n')
  }
}

export default MessageBoard
