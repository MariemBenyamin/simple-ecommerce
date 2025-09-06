const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 199.99,
        image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Experience crystal-clear audio with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, and premium comfort padding. Perfect for music lovers, professionals, and travelers who demand the best audio experience."
    },
    {
        id: 2,
        name: "Smart Fitness Tracker",
        price: 129.99,
        image: "https://images.pexels.com/photos/5707653/pexels-photo-5707653.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Track your health and fitness goals with our advanced smart fitness tracker. Monitor heart rate, sleep patterns, steps, calories, and more. Water-resistant design with 7-day battery life and smartphone connectivity for complete health insights."
    },
    {
        id: 3,
        name: "Professional Camera Lens",
        price: 899.99,
        image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Capture stunning professional-quality photos with this high-performance camera lens. Features advanced optical stabilization, fast autofocus, and superior glass construction. Perfect for portrait photography, landscapes, and professional shoots."
    },
    {
        id: 4,
        name: "Gaming Mechanical Keyboard",
        price: 149.99,
        image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Elevate your gaming experience with our premium mechanical keyboard. Features customizable RGB lighting, tactile mechanical switches, and programmable macro keys. Built for competitive gaming and professional typing with exceptional durability."
    },
    {
        id: 5,
        name: "Ultra HD Monitor",
        price: 349.99,
        image: "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Immerse yourself in stunning visual clarity with our 27-inch Ultra HD monitor. 4K resolution, HDR support, and wide color gamut perfect for gaming, content creation, and professional work. Multiple connectivity options and ergonomic design included."
    },
    {
        id: 6,
        name: "Wireless Charging Stand",
        price: 49.99,
        image: "https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Keep your devices powered with our sleek wireless charging stand. Compatible with all Qi-enabled devices, fast charging capability, and premium design that complements any workspace. Safe charging with temperature and overcharge protection."
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        price: 79.99,
        image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Enjoy rich, powerful sound anywhere with our portable Bluetooth speaker. 360-degree sound, waterproof design, and 12-hour battery life. Perfect for outdoor adventures, parties, and home entertainment with crisp bass and clear highs."
    },
    {
        id: 8,
        name: "Smartphone Gimbal",
        price: 189.99,
        image: "https://images.pexels.com/photos/4473796/pexels-photo-4473796.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Create professional-quality videos with our 3-axis smartphone gimbal. Advanced stabilization technology, intelligent tracking modes, and intuitive controls. Perfect for content creators, vloggers, and anyone who wants smooth, cinematic footage."
    },
    {
        id: 9,
        name: "Smart Home Assistant",
        price: 99.99,
        image: "https://images.pexels.com/photos/4790261/pexels-photo-4790261.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Control your smart devices, play music, and get instant information with our voice-activated smart home assistant. Compact design and wide compatibility with popular smart home ecosystems."
    },
    {
        id: 10,
        name: "Drone with 4K Camera",
        price: 599.99,
        image: "https://images.pexels.com/photos/4425870/pexels-photo-4425870.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Take breathtaking aerial shots with our advanced drone. Features 4K video recording, GPS tracking, obstacle avoidance, and up to 30 minutes of flight time."
    },
    {
        id: 11,
        name: "Smartwatch Pro",
        price: 249.99,
        image: "https://images.pexels.com/photos/2773942/pexels-photo-2773942.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Stay connected and track your fitness with our latest smartwatch. Offers customizable watch faces, heart rate monitoring, GPS, and app notifications."
    },
    {
        id: 12,
        name: "Ergonomic Office Chair",
        price: 299.99,
        image: "https://images.pexels.com/photos/792777/pexels-photo-792777.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Work in comfort with our ergonomic office chair. Features adjustable lumbar support, breathable mesh back, and 360-degree swivel wheels."
    },
    {
        id: 13,
        name: "Portable Power Bank",
        price: 39.99,
        image: "https://images.pexels.com/photos/4218546/pexels-photo-4218546.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Charge your devices on the go with our compact and powerful 20,000mAh power bank. Supports fast charging and dual USB outputs."
    },
    {
        id: 14,
        name: "Noise Cancelling Earbuds",
        price: 149.99,
        image: "https://images.pexels.com/photos/159377/headphones-music-ears-earphones-159377.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Enjoy distraction-free music with our premium noise-cancelling earbuds. Lightweight, sweat-resistant, and perfect for workouts and travel."
    },
    {
        id: 15,
        name: "Smart LED Light Bulb",
        price: 24.99,
        image: "https://images.pexels.com/photos/574285/pexels-photo-574285.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Transform your space with smart lighting. Control brightness and colors via mobile app or voice commands. Energy-efficient with long lifespan."
    },
    {
        id: 16,
        name: "Ergonomic Office Chair",
        price: 299.99,
        image: "https://images.pexels.com/photos/813691/pexels-photo-813691.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Work in comfort with an ergonomic office chair featuring adjustable lumbar support, breathable mesh, and smooth wheels."
    },
    {
        id: 17,
        name: "Drone with 4K Camera",
        price: 599.99,
        image: "https://images.pexels.com/photos/1983036/pexels-photo-1983036.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Take breathtaking aerial shots with a drone featuring 4K UHD camera, GPS, and long battery life for extended flights."
    },
    {
        id: 18,
        name: "Smart Thermostat",
        price: 179.99,
        image: "https://images.pexels.com/photos/3184618/pexels-photo-3184618.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Save energy and control your home’s temperature remotely with an AI-powered smart thermostat."
    },
    {
        id: 19,
        name: "Electric Standing Desk",
        price: 449.99,
        image: "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Boost productivity with a motorized standing desk. Adjustable height with memory presets and durable wood finish."
    },
    {
        id: 20,
        name: "Portable Projector",
        price: 279.99,
        image: "https://images.pexels.com/photos/210265/pexels-photo-210265.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Enjoy movies and games on the big screen anywhere with this portable mini projector. Features HDMI, USB, and wireless support."
    },
    {
        id: 21,
        name: "Smart Coffee Maker",
        price: 129.99,
        image: "https://images.pexels.com/photos/3049406/pexels-photo-3049406.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Wake up to fresh coffee every day with WiFi-enabled scheduling and multiple brewing options."
    },
    {
        id: 22,
        name: "Virtual Reality Headset",
        price: 399.99,
        image: "https://images.pexels.com/photos/756196/pexels-photo-756196.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Dive into immersive worlds with a VR headset. High-resolution display, wide field of view, and ergonomic design."
    },
    {
        id: 23,
        name: "Smart Refrigerator",
        price: 1299.99,
        image: "https://images.pexels.com/photos/3737637/pexels-photo-3737637.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Stay organized with a smart refrigerator featuring touch screen, cameras, and WiFi-enabled grocery management."
    },
    {
        id: 24,
        name: "Robot Vacuum Cleaner",
        price: 349.99,
        image: "https://images.pexels.com/photos/8566444/pexels-photo-8566444.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "Keep your floors spotless with a smart robot vacuum featuring laser mapping, auto-charging, and app controls."
    },
    {
        id: 25,
        name: "Smart Mirror",
        price: 499.99,
        image: "https://images.pexels.com/photos/773471/pexels-photo-773471.jpeg?auto=compress&cs=tinysrgb&w=500",
        description: "A futuristic smart mirror with weather updates, fitness tracking, and voice assistant integration."
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products };
}