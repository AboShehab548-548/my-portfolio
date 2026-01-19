




document.addEventListener('DOMContentLoaded', function() {
   
<script src="assets/vendor/glightbox/js/glightbox.min.js"></script>




    let projectCounter = {}; // لتتبع عدد المشاريع في كل لاب

// access control
    document.addEventListener('DOMContentLoaded', function () {
    try {
      if (typeof GLightbox === 'function') {
        GLightbox({ selector: '#access1lab-wrapper .glightbox' });
      }
    } catch (e) { /* ignore */ }

    try {
      var wrapper = document.getElementById('access1lab-wrapper');
      if (wrapper) {
        var shown = wrapper.querySelectorAll('.collapse.show');
        shown.forEach(function(el){ el.classList.remove('show'); });
      }
    } catch (e) { /* ignore */ }
  });

// Dom-based
 document.addEventListener('DOMContentLoaded', function () {
    try {
      if (typeof GLightbox === 'function') {
        GLightbox({ selector: '#dom1lab-wrapper .glightbox' });
      }
    } catch (e) { /* ignore */ }

    try {
      var wrapper = document.getElementById('dom1lab-wrapper');
      if (wrapper) {
        var shown = wrapper.querySelectorAll('.collapse.show');
        shown.forEach(function(el){ el.classList.remove('show'); });
      }
    } catch (e) { /* ignore */ }
  });





// clickjacking
 document.addEventListener('DOMContentLoaded', function () {
    try {
      if (typeof GLightbox === 'function') {
        GLightbox({ selector: '#clickjack1lab-wrapper .glightbox' });
      }
    } catch (e) { /* ignore */ }

    // Optional: small guard to prevent accidental auto-opening (defensive)
    // Ensure no collapse has 'show' at load under this wrapper
    try {
      var wrapper = document.getElementById('clickjack1lab-wrapper');
      if (wrapper) {
        var shown = wrapper.querySelectorAll('.collapse.show');
        shown.forEach(function(el){ el.classList.remove('show'); });
      }
    } catch (e) { /* ignore */ }
  });
// for csrf
 document.addEventListener('DOMContentLoaded', function () {
    try {
      if (typeof GLightbox === 'function') {
        GLightbox({ selector: '#csrf1lab-wrapper .glightbox' });
      }
    } catch (e) { /* ignore */ }
  });

    // for sql injection
  document.addEventListener('DOMContentLoaded', function () {
    try {
      if (typeof GLightbox === 'function') {
        GLightbox({ selector: '#sql1lab-wrapper .glightbox' });
      }
    } catch (e) { /* ignore */ }
  });
    
    // وظيفة لإنشاء معرف فريد للمشروع
    function generateProjectId(labId) {
        if (!projectCounter[labId]) {
            projectCounter[labId] = 0;
        }
        projectCounter[labId]++;
        return `project-${labId}-${projectCounter[labId]}`;
    }
    
    // وظيفة لإنشاء مشروع جديد كعنصر أكورديون
    function createNewProject(labId, projectName, discovery, exploitation, fix, screenshotUrl = "https://via.placeholder.com/300x200?text=Your+Screenshot+Here") {
        const projectsContainer = document.getElementById('projects-' + labId);
        
        if (!projectsContainer) return;

        const projectId = generateProjectId(labId);
        const headerId = `${projectId}-header`;
        const collapseId = `${projectId}-collapse`;

        const newProjectItem = document.createElement('div');
        newProjectItem.className = 'accordion-item project-item';
        newProjectItem.innerHTML = `
            <h2 class="accordion-header" id="${headerId}">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#${collapseId}" aria-expanded="false" aria-controls="${collapseId}">
                    ${projectName}
                </button>
            </h2>
            <div id="${collapseId}" class="accordion-collapse collapse" aria-labelledby="${headerId}" data-bs-parent="#projects-${labId}">
                <div class="accordion-body">
                    <div class="row">
                        <div class="col-md-4">
                            <h6 class="card-subtitle mb-2 text-muted">لقطة الشاشة</h6>
                            <img src="${screenshotUrl}" class="img-fluid rounded project-screenshot" alt="لقطة شاشة للمشروع">
                        </div>
                        <div class="col-md-8">
                            <h6 class="card-subtitle mb-2 text-muted">تفاصيل المشروع</h6>
                            <div class="project-details">
                                <p><strong>الاكتشاف:</strong> ${discovery}</p>
                                <p><strong>الاستغلال:</strong> ${exploitation}</p>
                                <p><strong>الإصلاح:</strong> ${fix}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        projectsContainer.appendChild(newProjectItem);
    }

    // وظيفة لإضافة مشروع جديد (تفاعلية)
    document.querySelectorAll('.add-project-btn').forEach(button => {
        button.addEventListener('click', function() {
            const labId = this.getAttribute('data-lab-id');
            
            // جمع البيانات من المستخدم
            const projectName = prompt("أدخل عنوان المشروع (مثال: اكتشاف ثغرة XSS في نموذج التعليقات):");
            if (!projectName) return;

            const discovery = prompt("صف عملية الاكتشاف (كيف وجدت الثغرة؟):");
            if (!discovery) return;

            const exploitation = prompt("صف عملية الاستغلال (كيف استغليت الثغرة؟):");
            if (!exploitation) return;

            const fix = prompt("صف عملية الإصلاح (كيف يمكن سد الثغرة؟):");
            if (!fix) return;

            const screenshotUrl = prompt("أدخل رابط لقطة الشاشة (اختياري، اضغط موافق للاستخدام الافتراضي):");
            
            // إنشاء المشروع
            createNewProject(labId, projectName, discovery, exploitation, fix, screenshotUrl || undefined);
        });
    });

    // تفعيل التبويبات (Bootstrap Tabs)
    var triggerTabList = [].slice.call(document.querySelectorAll('#cyberTabs button'))
    triggerTabList.forEach(function (triggerEl) {
        var tabTrigger = new bootstrap.Tab(triggerEl)

        triggerEl.addEventListener('click', function (event) {
            event.preventDefault()
            
        })
    })
});
