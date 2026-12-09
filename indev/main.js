const image = document.getElementById("iamge")
const exten = document.getElementById("extension")
const fname = document.getElementById("filenameyes")
const fileinf = document.getElementById("fileinfo")

function extension() {
    var filextns = image.value.split(".").at(-1)
    if (filextns !== undefined) {
        fileinf.classList.remove("invis")
        
        fname.value = image.value.match(/(?:^|[\\.])([^\\/]+?)(?=\.[^.]*$)/)[1].concat("-losbified")
        exten.innerText = ".".concat(filextns)
    }
}