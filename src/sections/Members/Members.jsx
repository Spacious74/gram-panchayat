import "./Members.css";

export function Members() {

    const membersData = [
        { name: "सर्पंच: अंजलि देवी", role: "मुखिया", ward: "केंद्रीय" },
        { name: "उप-सर्पंच: राकेश कुमार", role: "उप प्रमुख", ward: "पूर्व" },
        { name: "सदस्य: सुनीता", role: "शिक्षा", ward: "पश्चिम" },
        { name: "सदस्य: महेश", role: "स्वास्थ्य", ward: "उत्तर" },
        { name: "सदस्य: फ़रहान", role: "स्वच्छता", ward: "दक्षिण" },
    ];

    return (
        <section id="members" className="members-section px-8">
            <div className="container">
                <h2 className="section-title">पंचायत सदस्य</h2>
                <div className="table-wrapper">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>नाम</th>
                                <th>भूमिका</th>
                                <th>वार्ड</th>
                            </tr>
                        </thead>
                        <tbody>
                            {membersData.map((member, index) => (
                                <tr key={index}>
                                    <td>{member.name}</td>
                                    <td>{member.role}</td>
                                    <td>{member.ward}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}
