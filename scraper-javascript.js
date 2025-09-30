/**
 * scraper-javascript.js
 * step 1 - create a new folder
 * step 2 - open the new folder with vscode
 * step 3 - run node -v and npm -v, if not found run homebrew install
 * step 4 - run npm init and npm install cheerio (link -- https://medium.com/@joerosborne/intro-to-web-scraping-build-your-first-scraper-in-5-minutes-1c36b5c4b110)
 * step 5 - use the code below
 * step 6 - npm install jsdom
 * To run this script, copy and paste `node scraper-javascript.js` in the terminal
 */

// https://phoenix.craigslist.org/search/cta?query=honda%20crv#search=2~gallery~0
// all the links are under the div class=scrolling-container


// TODO: 
// code the search and go into the first 3 links





// require libs
const cheerio = require('cheerio');
const { JSDOM } = require('jsdom');


// modify this link for the search
const url = 'https://phoenix.craigslist.org/search/cta?query=honda%20crv#search=2~gallery~0';

// run the search page to get all links first
async function scrapeSearchData() {
    console.log('****************************start***************************')
    const response = await fetch(url)
    const $ = cheerio.load(await response.text())

    const html = $.html()

    const dom = new JSDOM(html);
    const document = dom.window.document;
    const myfile = document.body.innerHTML

    const results = document.querySelectorAll('.cl-static-search-result');

    results.forEach(li => {
    const link = li.querySelector('a');
    if (link) {
        console.log(link.href); // Prints the full URL
    }
    });

    console.log('****************************finish***************************')
}

// run this for each posting to get the data
// async function scrapePostingData() {
//     console.log('****************************start***************************')
//     const response = await fetch(url)
//     const $ = cheerio.load(await response.text())
//     const title = $('h1').text()
//     const postingBody = $('#postingbody').text()
//     console.log(title)
//     console.log(postingBody)
//     console.log('****************************finish***************************')
// }
// working

scrapeSearchData()