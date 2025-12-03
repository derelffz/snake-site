// Checklist Logic using jQuery
// Rubric #13: Proof of use of JQuery to enhance your web site

$(document).ready(function () {
    const $checkboxes = $('.checklist-item input[type="checkbox"]');
    const $progressBar = $('#progress-bar');
    const $progressText = $('#progress-text');

    function updateProgress() {
        const total = $checkboxes.length;
        const checked = $checkboxes.filter(':checked').length;
        const percentage = Math.round((checked / total) * 100);

        $progressBar.css('width', percentage + '%');
        $progressText.text(percentage + '% Complete');
    }

    $checkboxes.on('change', updateProgress);

    // Initialize
    updateProgress();
});
