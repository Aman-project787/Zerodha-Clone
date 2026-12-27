import Hero from "./Hero"
import LeftSection from "./LeftSection"
import RightSection from "./RightSection"
import Universe from "./Universe"


function Products() {

    return <>
        <Hero />
        <LeftSection 
        imageURL="public/kite.png" 
        Title="Kite" 
        imageDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices." 
        Link1="Try demo" 
        Link2="Learn more" 
        googlePlaystore="public/googlePlayBadge.svg" 
        appleStore ="public/appstoreBadge.svg" 
        icon = "public/arrow.png"
        />
        <RightSection 
         imageURL2="public/console.png" 
        Title2="Console" 
        imageDescription2="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations." 
        Link3="Learn more" 
        icon = "public/arrow.png"
        />
        <LeftSection 
        imageURL="public/coin.png" 
        Title="Coin" 
        imageDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices." 
        Link1="Coin" 
        googlePlaystore="public/googlePlayBadge.svg" 
        appleStore ="public/appstoreBadge.svg" 
        icon = "public/arrow.png"
        />
        <RightSection 
         imageURL2="public/kiteconnect.png" 
        Title2="Kite Connect API" 
        imageDescription2="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase." 
        Link3="Kite Connect" 
        icon = "public/arrow.png"
        />
        <LeftSection 
        imageURL="public/varsity.png" 
        Title="Varsity mobile" 
        imageDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."  
        googlePlaystore="public/googlePlayBadge.svg" 
        appleStore ="public/appstoreBadge.svg" 
        icon = "public/arrow.png"
        />
        <Universe />
    </>
}

export default Products