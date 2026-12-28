link <- function(text,url,bold=T) {
  words <- strsplit(text, ' ')[[1]]
  last_word <- words[length(words)]
  rest <- paste(words[0:(length(words)-1)],collapse=" ")
  if (bold) {
  paste0("[<b>",rest,' <span class="text-nowrap">',last_word," {{< fa arrow-up-right-from-square size=xs >}}</span></b>](",url,"){.logo-link}")
  }
  else {
  paste0("[",rest,' <span class="text-nowrap">',last_word," {{< fa arrow-up-right-from-square size=xs >}}</span>](",url,"){.logo-link}")
  }
}

translate <- function(french,english) {
  paste0('[',french,']{.content-visible when-profile=french}[',english,']{.content-visible when-profile=english}')
}