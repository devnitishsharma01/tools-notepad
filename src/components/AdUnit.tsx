import {useEffect, useRef, useState} from "react";

export default function AdUnit() {
    const [adsKey,setAdsKey] = useState(0);
    const banner = useRef<HTMLDivElement | null>(null)
    const atOptions = {
        'key' : '2680d6ea1c10ab740bba05a1541672be',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
    }
    useEffect(() => {
        if (banner.current && !banner.current.firstChild) {
            const conf = document.createElement('script')
            const script = document.createElement('script')
            script.type = 'text/javascript'
            script.src = `//www.topcreativeformat.com/${atOptions.key}/invoke.js`
            conf.innerHTML = `atOptions = ${JSON.stringify(atOptions)}`
            banner.current.append(conf)
            banner.current.append(script)
        }
    }, [banner])
    return <div ref={banner} key={adsKey} style={{display:'flex', justifyContent:'center'}} />
}
