const palette1Items = document.querySelectorAll('.palette1 div');

const palette2Items = document.querySelectorAll('.palette2 div');

const blocks = document.querySelectorAll('.block');

palette1Items.forEach(item => {
    item.addEventListener('click', () => {
        const color = getComputedStyle(item).backgroundColor;
        blocks.forEach(block => {
            block.style.backgroundColor = color;
        });
    });
});

palette2Items.forEach(item => {
    item.addEventListener('click', () => {
        const color = getComputedStyle(item).backgroundColor;
        document.body.style.backgroundColor = color;
    });
});




