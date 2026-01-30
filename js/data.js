const products = [
    {
        id: 1,
        name: "عسل سدر جبلي فاخر",
        category: "sidr",
        price: 450,
        rating: 5,
        image: "./assets/images/product1.png",
        description: "عسل سدر طبيعي 100% مستخرج من أعالي الجبال. يتميز بطعم قوي ولون عنبري داكن. مفيد جداً للمناعة والصحة العامة.",
        weights: ["250 جم", "500 جم", "1 كجم"],
        badges: ["الأكثر مبيعاً", "طبيعي"]
    },
    {
        id: 2,
        name: "عسل زهرة البرسيم",
        category: "clover",
        price: 180,
        rating: 4.5,
        image: "./assets/images/product2.png",
        description: "عسل برسيم نقي ذو مذاق خفيف ولون فاتح. مثالي للأطفال والتحلية اليومية. غني بالفيتامينات والمعادن.",
        weights: ["500 جم", "1 كجم"],
        badges: ["قيمة ممتازة"]
    },
    {
        id: 3,
        name: "عسل موالح (حمضيات)",
        category: "citrus",
        price: 220,
        rating: 4.8,
        image: "./assets/images/product3.png",
        description: "عسل الموالح المميز برائحة زهر البرتقال والليمون. خفيف على المعدة وممتاز لنزلات البرد.",
        weights: ["500 جم", "1 كجم"],
        badges: []
    },
    {
        id: 4,
        name: "عسل حبة البركة",
        category: "other",
        price: 350,
        rating: 4.9,
        image: "./assets/images/product4.png",
        description: "مزيج رائع من العسل الطبيعي، يتميز بفوائد حبة البركة المعروفة للمناعة.",
        weights: ["250 جم", "500 جم"],
        badges: ["صحي"]
    },
    {
        id: 5,
        name: "عسل زهور برية",
        category: "wildflower",
        price: 200,
        rating: 4.6,
        image: "./assets/images/product5.png",
        description: "عسل متعدد الزهور البرية، يجمع بين فوائد ومذاق مجموعة متنوعة من النباتات. طعم غني وفريد.",
        weights: ["500 جم", "1 كجم"],
        badges: []
    },
    {
        id: 6,
        name: "غذاء ملكات النحل",
        category: "other",
        price: 800,
        rating: 5,
        image: "./assets/images/product6.png",
        description: "غذاء ملكات النحل الصافي لتعزيز الطاقة والحيوية. منتج فائق الجودة بتركيز عالي.",
        weights: ["10 جم", "20 جم"],
        badges: ["فاخر"]
    },
    {
        id: 7,
        name: "شمع العسل",
        category: "other",
        price: 150,
        rating: 4.7,
        image: "./assets/images/product7.png",
        description: "قطعة شمع عسل طبيعية طازجة من الخلية مباشرة. طعم لا يقاوم وفوائد صحية عديدة.",
        weights: ["250 جم"],
        badges: []
    },
    {
        id: 8,
        name: "عسل سمر",
        category: "sidr", // Often grouped similarly in simple stores or separate, keeping simple
        price: 500,
        rating: 4.8,
        image: "./assets/images/product8.png",
        description: "عسل السمر المعروف بلونه الداكن وقوامه الثقيل وفوائده العظيمة للجهاز الهضمي.",
        weights: ["500 جم", "1 كجم"],
        badges: ["نادر"]
    }
];

if (typeof module !== 'undefined') {
    module.exports = products;
}
