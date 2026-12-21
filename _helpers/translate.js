var buttons = document.getElementsByClassName("nav-link");

var toggle = buttons.item(buttons.length - 1)

toggle.classList.add("btn");
toggle.classList.add("btn-language");

function getDomainFromUrl(url) {
    const regex = /^(?:https?:\/\/)?(?:www\.)?([^\/]+)(\/yanis-da-cunha)?/i;
    const match = url.match(regex);
    return match ? match[0] : null; // Return the domain if found
}


toggle.addEventListener('click',function (e) {
  var domain = getDomainFromUrl(location.href)

  if (toggle.textContent.includes('English')) {
    window.location = location.href.replace(domain,domain+'/en')
  }
  
  if (toggle.textContent.includes('Français')) {
    window.location = location.href.replace('/en/','/');
  }
})