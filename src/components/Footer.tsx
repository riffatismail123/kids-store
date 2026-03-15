import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"

export default function Footer(){

return(

<footer className="bg-black text-white mt-20">

<div className="max-w-7xl mx-auto p-8 grid grid-cols-3 gap-6">

<div>
<h3 className="font-bold text-lg">
Kids Store
</h3>
<p className="text-gray-400">
Best fashion for boys and girls.
</p>
</div>

<div>
<h3 className="font-bold mb-2">
Quick Links
</h3>

<ul className="space-y-1 text-gray-400">
<li>Home</li>
<li>Products</li>
<li>Contact</li>
</ul>

</div>

<div>

<h3 className="font-bold mb-2">
Follow Us
</h3>

<div className="flex gap-4">

<FaFacebook/>
<FaInstagram/>
<FaTwitter/>

</div>

</div>

</div>

<div className="text-center border-t border-gray-700 p-4 text-gray-400">

© 2026 Kids Store - All rights reserved by Riffat Ismail

</div>

</footer>

)

}