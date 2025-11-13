import { FaTshirt, FaMobileAlt, FaLaptop, FaCouch, FaAppleAlt, FaHome } from "react-icons/fa";
import { MdApps } from "react-icons/md";


export const shoppingCategories = [
  { name: "all", icon: <MdApps size={35} className="text-gray-700" /> },
  { name: "smartphones", icon: <FaMobileAlt size={35} className="text-green-600" /> },
  { name: "laptops", icon: <FaLaptop size={35} className="text-sky-700" /> },
  { name: "fashion", icon: <FaTshirt size={35} className="text-indigo-500" /> },
  { name: "furniture", icon: <FaCouch size={35} className="text-amber-700" /> },
  { name: "groceries", icon: <FaAppleAlt size={35} className="text-red-600" /> },
  { name: "home", icon: <FaHome size={35} className="text-orange-600" /> },
];
