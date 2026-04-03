function update(prop, value) {
    const container = document.getElementById('container');

    if(prop==='jc'){
        container.style.justifyContent=value;
    }

    if(prop==='ai'){
        container.style.alignItems = value;
    }
}