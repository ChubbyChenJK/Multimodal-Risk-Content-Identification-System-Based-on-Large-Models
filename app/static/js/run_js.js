function toggleOptions() {
    const optionList = document.getElementById('option-list');
    const arrowIcon = document.querySelector('.arrow-icon');

    if (optionList.style.display === 'none' || optionList.style.display === '') {
        optionList.style.display = 'flex';
        optionList.classList.add('show');
        arrowIcon.style.transform = 'rotate(180deg)'; // 向下箭头
    } else {
        optionList.style.display = 'none';
        optionList.classList.remove('show');
        arrowIcon.style.transform = 'rotate(0deg)'; // 向上箭头
    }
}

function selectOption(optionId) {
    // 清除所有选项的选择状态
    const options = document.querySelectorAll('.option-label');
    options.forEach(option => option.classList.remove('selected'));

    // 设置当前选项为选中状态
    const selectedOption = document.querySelector(`#${optionId}`);
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }

    // 关闭选项列表
    const optionList = document.getElementById('option-list');
    if (optionList.style.display !== 'none') {
        optionList.style.display = 'none';
        optionList.classList.remove('show');
        const arrowIcon = document.querySelector('.arrow-icon');
        arrowIcon.style.transform = 'rotate(0deg)'; // 向上箭头
    }
}

function previewImage() {
    const input = document.getElementById('image-input');
    const preview = document.getElementById('image-preview');

    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(input.files[0]);
    } else {
        preview.innerHTML = '';
    }
}

function previewFile() {
    const input = document.getElementById('file-input');
    const preview = document.getElementById('file-preview');

    if (input.files && input.files[0]) {
        const file = input.files[0];
        const fileType = file.type;

        if (fileType.startsWith('video/')) {
            preview.innerHTML = `<video controls><source src="${URL.createObjectURL(file)}" type="${fileType}"></video>`;
        } else if (fileType.startsWith('audio/')) {
            preview.innerHTML = `<audio controls><source src="${URL.createObjectURL(file)}" type="${fileType}"></audio>`;
        } else {
            preview.innerHTML = 'Unsupported file type';
        }
    } else {
        preview.innerHTML = '';
    }
}

function executeTest() {
    // 执行检测的逻辑
    console.log('Executing test...');
}