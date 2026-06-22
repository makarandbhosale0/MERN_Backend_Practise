const ImageKit = require('@imagekit/nodejs')

const imageKit = new ImageKit({
    privateKey: "private_key"

})

async function uploadFile(buffer) {
    const result = await imageKit.file.upload({
        file: buffer.toString("base64"),
        filename: "image.jpg"

    })
    
}

module.exports = uploadFile