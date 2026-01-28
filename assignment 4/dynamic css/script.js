const textContainer = document.getElementById('text-container');

document.getElementById('colorchange').addEventListener('click', () => {
    const colorValue = document.getElementById('colorbox').value;
    textContainer.style.color = colorValue;
});

const fontSlider = document.getElementById('fontsize');
fontSlider.addEventListener('input', () => {
    textContainer.style.fontSize = fontSlider.value + "px";
});

document.getElementById('italic').addEventListener('click', () => {
    textContainer.style.fontStyle = textContainer.style.fontStyle === 'italic' ? 'normal' : 'italic';
});

document.getElementById('underline').addEventListener('click', () => {
    textContainer.style.textDecoration = textContainer.style.textDecoration === 'underline' ? 'none' : 'underline';
});

document.getElementById('bold').addEventListener('click', () => {
    textContainer.style.fontWeight = textContainer.style.fontWeight === 'bold' ? 'normal' : 'bold';
});

document.getElementById('list').addEventListener('change', (e) => {
    textContainer.style.fontFamily = e.target.value;
});

document.getElementById('getstyle').addEventListener('click', () => {
    const propsPara = document.getElementById('css-props');
    
    const color = textContainer.style.color || "black";
    const fontSize = textContainer.style.fontSize || "55px";
    const fontStyle = textContainer.style.fontStyle || "normal";
    const textDecoration = textContainer.style.textDecoration || "none";
    const fontWeight = textContainer.style.fontWeight || "normal";
    const fontFamily = textContainer.style.fontFamily || "serif";

    let cssString = `color: ${color}; `;
    cssString += `font-size: ${fontSize}; `;
    cssString += `font-family: ${fontFamily}; `;
    cssString += `font-style: ${fontStyle}; `;
    cssString += `font-weight: ${fontWeight}; `;
    cssString += `text-decoration: ${textDecoration};`;

    propsPara.innerText = cssString;
});