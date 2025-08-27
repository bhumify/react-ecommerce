
const data = [
  {
    id: 1,
    category: "laptop",
    name:"Gaming Laptop",
    price: 120000,
    image:"https://www.notebookcheck.net/fileadmin/Notebooks/MSI/special/BTS_2022/MSI_NB_GE76_Raider_1.png ",
    description:"High-performance laptop for gaming and multitasking ",
    specs:{CPU: "i7", RAM: "16GB", Storage: "512GB SSD", GPU: "RTX 3060"}
  },
   {
    id: 2,
    category: "keyboard",
    name:"Mechanical Keyboard",
    price: 50000,
    image:"https://www.pngplay.com/wp-content/uploads/13/Gaming-Keyboard-Transparent-Free-PNG.png",
    // image:" https://www.pngplay.com/wp-content/uploads/13/Mechanical-Keyboard-Free-Picture-PNG.png",
    description:"RGB mechanical keyboard with tactile switches",
    specs:{"Switch Type": "Blue", "Backlight": "RGB", "Connectivity": "USB"}
  },
   
    {
    id: 3,
    category: "headphone",
    name:"Noise Cancelling Headphones",
    price: 2000,
    image:"https://www.pngmart.com/files/22/Headphone-Model-PNG-HD.png",
    description:"Comfortable headphones with active noise cancellation",
    specs:{"Battery Life": "20h", "Connectivity": "Bluetooth", "Type": "Over-ear"},
  },
   
  
   {
    id: 4,
    category: "mouse",
    name:"Wireless Mouse",
    price: 2500,
    image:"https://i.dell.com/is/image/DellContent/content/dam/images/products/electronics-and-accessories/dell/pointing-devices/ms300/ms300-kbm-04-bk.psd?fmt=png-alpha&pscan=auto&scl=1&hei=804&wid=958&qlt=100,1&resMode=sharp2&size=958,804&chrss=full",
    description:"Ergonomic wireless mouse with adjustable DPI",
    specs:{"DPI": "1600", "Buttons": "6", "Connectivity": "Wireless"},
  },
   {
    id: 5,
    category: "monitor",
    name:"4k Monitors",
    price:7000,
    image:"https://wallpapers.com/images/hd/4k-uhd-monitor-png-05242024-0rfxuai34tjl4a6w.png",
    description: "Ultra HD 27-inch monitor for gaming and work",
    specs:{"Resolution": "3840x2160", "Refresh Rate": "144Hz", "Ports": "HDMI/DP"},
  },
   
    {
    id: 6,
    category:"accessories",
    name:"USB-C Hub",
    price:1500 ,
    image:"https://www.bright.com.br/media/djcatalog2/images/item/3/hub-usb-plug-tipo-c-4-portas-usb-3-0_f.png",
    description: "Expand your laptop connectivity with multiple ports",
    specs:{"Ports": "4", "Type": "USB-C", "Material": "Aluminum"},
  },
  
  {
    id: 7,
    category: "accessories",
    name: "Sandisk 1TB Portable SSD",
    price: 15000,
    image:"https://shop.sandisk.com/content/dam/store/en-us/assets/products/portable/sandisk-usb-3-2-ssd/gallery/sandisk-usb-3-2-ssd-front.png",
    description: "High-speed portable SSD for data transfer and storage.",
    specs:   { "Interface": "USB-C",
    "Read Speed": "1050MB/s",
    "Durability": "Shock Resistant",
    "Capacity": "1TB",
    "Material": "Aluminum",   
    }
  },

    {
    id: 8,
    category: "phone",
    name: "OnePlus Nord CE 3",
    price: 45000,
    description: "Affordable phone with balanced performance and 5G support.",
    specs: {   
    "Display": "6.7'' AMOLED",
    "Processor": "Snapdragon 782G",
    "RAM": "8GB",
    "Storage": "128GB",
    "Connectivity": "5G"
    },
    image: " https://oasis.opstatics.com/content/dam/oasis/page/2023/global/product/larry/specs/product-black.png"
  },
    {
    id: 9,
    category: "phone",
    name: "iPhone 14",
    price: 140000,
    description: "Premium smartphone with powerful performance and great cameras.",
     image: "https://www.pngmart.com/files/22/iPhone-14-PNG-Image.png",
    specs: {
    "Display": "6.1'' Super Retina XDR",
    "Processor": "A15 Bionic",
    "Storage": "128GB",
    "Cameras": "Dual Camera System",
    "OS": "iOS"}
  },
  {
    id: 10,
    category: "phone",
    name: "Samsung Galaxy S23",
    price: 125000,
    description: "Flagship Android phone with high-end performance and design.",
    specs: {"Display": "6.1'' AMOLED",
    "Processor": "Snapdragon 8 Gen 2",
    "RAM": "8GB",
    "Storage": "256GB",
    "OS": "Android"},
    image: "https://static.vecteezy.com/system/resources/previews/022/722/945/original/samsung-galaxy-s23-ultra-transparent-image-free-png.png"
  },
    {
    id: 11,
    category: "laptop",
    name: "Dell Inspiron 15",
    price: 65000,
    description: "A reliable laptop for students and professionals.",
    specs: {
          "Processor": "Intel i5",
    "RAM": "8GB",
    "Storage": "512GB SSD",
    "Display": "15.6''",
    "OS": "Windows"

    },
    image: "https://rousselinformatique.com/wp-content/uploads/2022/08/3511.png"
  },
   {
    id: 12,
    category: "laptop",
    name: "MacBook Air M1",
    price: 120000,
    description: "Lightweight laptop with Apple’s M1 chip and long battery life.",
    specs: {
      "Processor": "Apple M1",
    "RAM": "8GB",
    "Storage": "256GB SSD",
    "Display": "13.3'' Retina",
    "OS": "macOS"   
    },
    image: "https://pngimg.com/uploads/macbook/macbook_PNG65.png"
  },    
]

export default data;