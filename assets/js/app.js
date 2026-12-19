
const button = document.getElementById('btn-load');
const resultDiv = document.getElementById('result');

async function fetchDogImage() {
    // ล็อกปุ่มชั่วคราวขณะโหลด ป้องกันการกดรัวๆ
    button.disabled = true;
    button.textContent = '⏳ กำลังโหลด...';
    resultDiv.innerHTML = '<span class="status-loading">กำลังตามหาน้องหมา...</span>';
    
    try {
        // 1. ยิง Request ไปที่ API
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        // 2. แปลงข้อมูลที่ได้รับเป็น JSON
        const data = await response.json();

        // 3. นำข้อมูลไปแสดงผลบนหน้าเว็บ
        resultDiv.innerHTML = `<img src="${data.message}" alt="สุนัขน่ารัก">`;
    } catch (error) {
        resultDiv.innerHTML = '<span class="status-error">❌ เกิดข้อผิดพลาดในการโหลดข้อมูล</span>';
        console.error(error);
    } finally {
        // คืนค่าปุ่มให้กลับมากดได้อีกครั้ง
        button.disabled = false;
        button.textContent = '🎲 โหลดรูปใหม่กดที่นี่';
    }
}

button.addEventListener('click', fetchDogImage);
