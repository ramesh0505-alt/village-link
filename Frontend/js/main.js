
function renderList(data, containerId, renderFn, emptyMsg = "No records have been added yet.", hideOnEmpty = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (data === null) {
        if (hideOnEmpty && container.parentElement.tagName === 'SECTION') container.parentElement.style.display = 'none';
        else container.innerHTML = '<div class="alert alert-danger">Unable to load data. Please try again later.</div>';
        return;
    }
    
    if (data.length === 0) {
        if (hideOnEmpty && container.parentElement.tagName === 'SECTION') container.parentElement.style.display = 'none';
        else container.innerHTML = `<div class="alert alert-light border py-4 text-center">${emptyMsg}</div>`;
        return;
    }
    
    // We have data
    if (hideOnEmpty && container.parentElement.tagName === 'SECTION') container.parentElement.style.display = 'block';
    container.innerHTML = data.map(renderFn).join('');
}
