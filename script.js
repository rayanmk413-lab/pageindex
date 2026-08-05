// 1. استخدام let بدلاً من const للمصفوفة حتى نتمكن من التعديل والإضافة عليها
let courses = [
    {
        icon: "fa-mobile-screen-button",
        category: "Cross-Platform",
        title: "Flutter Course",
        description: "بناء تطبيقات متكاملة واحترافية لنظامي Android و iOS باستخدام إطار عمل Flutter ولغة Dart.",
        price: "$50",
        priceUnit: "/ للدورة",
        courseNameParam: "Flutter"
    },
    {
        icon: "fa-laptop-code",
        category: "Web Development",
        title: "Frontend Course",
        description: "تطوير واجهات المستخدم الحديثة والتفاعلية بأسلوب احترافي باستخدام HTML5, CSS3, و JavaScript.",
        price: "$70",
        priceUnit: "/ للدورة",
        courseNameParam: "Frontend"
    },
    {
        icon: "fa-server",
        category: "Server & Databases",
        title: "Backend Course",
        description: "إتقان بناء الخوادم، قواعد البيانات، ربط APIs وتأمين الأنظمة الخلفية بأسلوب عملي شامل.",
        price: "$100",
        priceUnit: "/ للدورة",
        courseNameParam: "Backend"
    }
];

// 2. دالة عرض الكورسات
function renderCourses() {
    const container = document.getElementById("courses-container");
    const phoneNumber = "963941899671";

    container.innerHTML = courses.map(course => {
        const message = encodeURIComponent(`مرحباً أستاذ كرم، أرغب بالاستفسار عن كورس ${course.courseNameParam}`);
        
        return `
            <div class="course-card">
                <div>
                    <div class="card-top">
                        <div class="icon-box">
                            <i class="fa-solid ${course.icon}"></i>
                        </div>
                        <span class="tag-badge">${course.category}</span>
                    </div>
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-desc">${course.description}</p>
                </div>
                <div>
                    <div class="price-wrapper">
                        <div class="price-amount">${course.price} <span>${course.priceUnit}</span></div>
                    </div>
                    <a href="https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}" target="_blank" class="btn-action">
                        <i class="fa-brands fa-whatsapp"></i> احجز مقعدك الآن
                    </a>
                </div>
            </div>
        `;
    }).join("");
}

// 3. إعداد التحكم بالنموذج وإضافة الكورس الجديد
document.addEventListener("DOMContentLoaded", () => {
    renderCourses();

    const modal = document.getElementById("course-modal");
    const openBtn = document.getElementById("add-course-btn");
    const closeBtn = document.getElementById("close-modal-btn");
    const form = document.getElementById("add-course-form");

    // فتح النافذة
    openBtn.addEventListener("click", () => modal.classList.remove("hidden"));

    // إغلاق النافذة
    closeBtn.addEventListener("click", () => modal.classList.add("hidden"));

    // عند الضغط على حفظ في النموذج
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // منع إعادة تحميل الصفحة

        // إنشاء كائن الكورس الجديد من حقول الإدخال
        const newCourse = {
            icon: document.getElementById("course-icon").value,
            category: document.getElementById("course-category").value,
            title: document.getElementById("course-title").value,
            description: document.getElementById("course-desc").value,
            price: document.getElementById("course-price").value,
            priceUnit: "/ للدورة",
            courseNameParam: document.getElementById("course-param").value
        };

        // إضافة الكورس الجديد إلى نهاية المصفوفة
        courses.push(newCourse);

        // إعادة رسم الكروت في الصفحة للتحديث
        renderCourses();

        // إغلاق النموذج وتفريغ الحقول
        form.reset();
        modal.classList.add("hidden");
    });
});