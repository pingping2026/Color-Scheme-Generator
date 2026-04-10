const inputValue = document.getElementById("input-color")
const selector = document.getElementById("selector")
const render = document.getElementById("render")
const display = document.getElementById("display")

function copyText(text) {
      const input = document.createElement("input")
      input.value = text
      document.body.appendChild(input)
      input.select()
      document.execCommand("copy")
      document.body.removeChild(input)
      alert("copied:" + text)
    }

function getColors(){
    const hex = inputValue.value.replace('#', '');
    const url = `https://www.thecolorapi.com/scheme?hex=${hex}&mode=${selector.value}&count=5`
    display.innerHTML = ""
    fetch(url).then(res => res.json()).then(data => {
        data.colors.forEach(function(color){
            const wrapper = document.createElement('div')
            wrapper.className = 'container'
            const box = document.createElement('div')
            box.className = 'color-box';
            box.style.background = color.hex.value
            const text = document.createElement('div')
            text.textContent = color.hex.value
            wrapper.appendChild(box)
            wrapper.appendChild(text)
            display.appendChild(wrapper)
            
            box.onclick = () => copyText(color.hex.value)
        })
        })
}

getColors()

render.addEventListener("click",getColors)

