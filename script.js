
const opportunities = [
    { title: "دبلومة التركيبات الكهربائية", type: "course", company: "Eduneer", status: "متاح الآن" },
    { title: "تدريب توزيع كهربي", type: "internship", company: "Eduneer", status: "قريباً" },
    { title: "كورس كلاسيك كنترول", type: "course", company: "Eduneer", status: "سجل الآن" }
];

function displayOpportunities(data) {
    const grid = document.getElementById('opportunity-grid');
    if(!grid) return;
    grid.innerHTML = ''; 
    data.forEach(item => {
        grid.innerHTML +=`
            <div class="card" style="background:white; padding:20px; border:1px solid #ddd; margin:10px; border-radius:8px; text-align:right;">
                <h3>${item.title}</h3>
                <p>بواسطة: ${item.company}</p>
                <span style="color:green">${item.status}</span>
            </div>`;
    });
}

function filterCards(type) {
    if (type === 'all') {
        displayOpportunities(opportunities);
    } else {
        const filtered = opportunities.filter(i => i.type === type);
        displayOpportunities(filtered);
    }
}

window.onload = () => displayOpportunities(opportunities);










