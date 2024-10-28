const selectTypeBtn = document.getElementById("selectTypeBtn");
const dropdownMenu = document.getElementById("dropdownMenu");
let selectedType = null;

selectTypeBtn.addEventListener("click", function() {
    dropdownMenu.style.display = dropdownMenu.style.display === "none" || dropdownMenu.style.display === "" ? "block" : "none";
});

dropdownMenu.querySelectorAll(".dropdown-item").forEach(item => {
    item.addEventListener("click", function() {
        selectedType = this.getAttribute("data-type");
        selectTypeBtn.innerText = `已选择类型 ${selectedType}`;
        dropdownMenu.style.display = "none";
    });
});

document.getElementById("startDetectionBtn").addEventListener("click", function() {
    const imageFile = document.getElementById("imageFile").files[0];
    const textFile = document.getElementById("textFile").files[0];
    const otherFile = document.getElementById("otherFile").files[0];

    if (!imageFile && !textFile && !otherFile) {
        alert("请至少上传一个文件！");
    } else if (!selectedType) {
        alert("请选择检测类型！");
    } else {
        alert(`开始检测...\n已选择类型: ${selectedType}`);
    }
});

function previewImage() {
    const fileInput = document.getElementById('image-input');
    const imageUploadBox = document.getElementById('image-upload-box');
    const imagePreview = document.getElementById('image-preview');
    imagePreview.innerHTML = ""; // Clear previous content

    const file = fileInput.files[0];
    if (file) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        imagePreview.appendChild(img);
        
        imageUploadBox.style.display = 'none'; // Hide upload box
        imagePreview.style.display = 'flex';  // Show preview
    }
}

function resetUpload(type) {
    const input = document.getElementById(`${type}-input`);
    const uploadBox = document.getElementById(`${type}-upload-box`);
    const preview = document.getElementById(`${type}-preview`);
    
    input.value = ""; // Clear file input
    uploadBox.style.display = 'flex'; // Show upload box
    preview.style.display = 'none';   // Hide preview area
}



function previewFile() {
    const fileInput = document.getElementById('file-input');
    const fileUploadBox = document.getElementById('file-upload-box');
    const filePreview = document.getElementById('file-preview');
    filePreview.innerHTML = ""; // Clear previous content

    const file = fileInput.files[0];
    if (file) {
        const mediaElement = document.createElement(file.type.startsWith('video/') ? 'video' : 'audio');
        mediaElement.src = URL.createObjectURL(file);
        mediaElement.controls = true; // Show playback controls
        mediaElement.style.maxWidth = '100%'; // Ensure the media element is responsive
        mediaElement.style.maxHeight = '100%'; // Ensure the media element is responsive

        filePreview.appendChild(mediaElement);

        fileUploadBox.style.display = 'none'; // Hide upload box
        filePreview.style.display = 'flex';   // Show media preview
    }
}


document.getElementById("imageFile").addEventListener("change", function() {
    previewFile(this.files[0], document.getElementById("imagePreview"));
});

document.getElementById("textFile").addEventListener("change", function() {
    previewFile(this.files[0], document.getElementById("textPreview"));
});

document.getElementById("otherFile").addEventListener("change", function() {
    previewFile(this.files[0], document.getElementById("otherPreview"));
});

// Hide dropdown when clicking outside
document.addEventListener("click", function(event) {
    if (!selectTypeBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
        dropdownMenu.style.display = "none";
    }
});
