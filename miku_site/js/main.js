document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.faq-group-header').forEach(header => {
        header.addEventListener('click', () => {
            const group = header.closest('.faq-group');
            const body = group.querySelector('.faq-group-body');
            const icon = header.querySelector('i');

            body.classList.toggle('open');

            if (body.classList.contains('open')) {
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
            } else {
                icon.classList.remove('fa-minus');
                icon.classList.add('fa-plus');
            }
        });
    });
});
