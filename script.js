// 1. تحديد العناصر التي سنحتاجها من الصفحة
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. وظيفة إضافة مهمة جديدة
function addTask() {
    const taskText = input.value;

    if (taskText === "") {
        alert("Please write something!"); // تنبيه إذا كان الحقل فارغاً
        return;
    }

    // إنشاء عنصر قائمة جديد (li)
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    // إضافة وظيفة الشطب عند الضغط على النص
    li.addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    // إضافة وظيفة الحذف عند الضغط على زر Delete
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function(e) {
        e.stopPropagation(); // لمنع تشغيل وظيفة الشطب عند الحذف
        li.remove();
    });

    // إضافة المهمة إلى القائمة الظاهرة في الصفحة
    todoList.appendChild(li);

    // تفريغ مربع النص بعد الإضافة
    input.value = "";
}

// 3. تشغيل الوظيفة عند الضغط على الزر
addBtn.addEventListener('click', addTask);

// 4. تشغيل الوظيفة عند الضغط على زر Enter في لوحة المفاتيح
input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});