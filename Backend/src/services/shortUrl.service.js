import { saveShortUrl } from "../dao/shortUrl.js"
import { generateNanoId } from "../utils/helpers.js"

export const shortUrlWithoutUser = async (url) => {
    const shortUrl = generateNanoId(7)
    if(!shortUrl) throw new Error("Short URL not generated")
    await saveShortUrl(url, shortUrl)
    return shortUrl
}
export const shortUrlWithUser = async (url, userId) => {
    const shortUrl = generateNanoId(7)
    await saveShortUrl(url, shortUrl, userId)
    return shortUrl
}