const dropDown = document.querySelector('.drop-down')
const dropDownTwo = document.querySelector('.two')
const dropBtn = document.querySelector('.drop-btn')
const dropBtnTwo = document.querySelector('.drop-btn-two')


dropBtn.addEventListener('click', () => {
    dropDown.classList.toggle('show')

    const arrow = dropBtn.querySelector('.down-arrow')
    arrow.src = dropDown.classList.contains('show')
        ? 'images/icon-arrow-down.svg'
        : 'images/icon-arrow-up.svg'
})

dropBtnTwo.addEventListener('click', () => {
    dropDownTwo.classList.toggle('show')

    const arrow = dropBtnTwo.querySelector('.down-arrow')
    arrow.src = dropDownTwo.classList.contains('show')
        ? 'images/icon-arrow-down.svg'
        : 'images/icon-arrow-up.svg'
})