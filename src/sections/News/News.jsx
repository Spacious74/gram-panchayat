import "./News.css"; // custom responsive css

const NewsSection = () => {
  const newsData = [
    {
      id: 1,
      title: "स्वच्छता अभियान इस रविवार",
      date: "15 Sep 2025",
      desc: "पूरे गाँव में स्वच्छता अभियान आयोजित किया जाएगा। सभी ग्रामीणवासियों से भाग लेने की अपील है।",
      img: "https://pm-yojana.in/uploads/images/2022/03/webp/image_750x500_621d9e906ca7c.webp",
    },
    {
      id: 2,
      title: "नि:शुल्क स्वास्थ्य शिविर",
      date: "22 Sep 2025",
      desc: "प्राथमिक स्वास्थ्य केंद्र में नि:शुल्क जाँच और परामर्श। समय: सुबह 10 बजे से शाम 4 बजे तक।",
      img: "https://pbs.twimg.com/media/FMkkoefacAIW8Ob.jpg",
    },
    {
      id: 3,
      title: "किसान बैठक",
      date: "30 Sep 2025",
      desc: "नई खेती तकनीकों और योजनाओं पर चर्चा करने के लिए पंचायत भवन में बैठक आयोजित की जाएगी।",
      img: "https://polysilirrigation.com/wp-content/gallery/better-cotton-initiative-farmers-meeting-at-bhoyara-village/IMG-20181022-WA0026.jpg",
    },
  ];

  return (
    <section id="news" className="px-8 py-6 news-section">
      <div className="news-title font-bold mb-3">समाचार</div>

      <div className="news-grid">
        {newsData.map((news) => (
          <div key={news.id} className="news-card shadow-2 surface-card">
            <img src={news.img} alt={news.title} className="news-img" />
            <div className="p-3">
              <div className="flex align-items-center justify-content-between mb-2">
                <h3 className="text-lg font-semibold m-0">{news.title}</h3>
                <span className="news-badge">नया</span>
              </div>
              <p className="text-sm text-gray-500 mb-2">{news.date}</p>
              <p className="mb-3 text-sm text-gray-700">{news.desc}</p>
              <a href="/" className="text-green-600 font-medium text-sm hover:underline">
                और पढ़ें →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
