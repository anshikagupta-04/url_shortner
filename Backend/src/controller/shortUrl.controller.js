import { getShortUrl } from "../dao/shortUrl.js"
import { shortUrlWithoutUser } from "../services/shortUrl.service.js"
import wrapAsync from "../utils/tryCatchWrapper.js"

export const createShortUrl = wrapAsync(async(req, res)=>{
    const {url} = req.body
    const shortUrl = await shortUrlWithoutUser(url)
    res.send(process.env.APP_URL + shortUrl)
})

export const redirectFromShortUrl = wrapAsync (async (req, res) => {
    const {id} = req.params
    const url = await getShortUrl(id)
    console.log(url);
    
    if(!url) throw new Error("Short url not found")
    res.redirect(url.full_url)
})