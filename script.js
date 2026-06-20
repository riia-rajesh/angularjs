function loadPage(page) {
    const xhr = new XMLHttpRequest();

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById("content").innerHTML =
                xhr.responseText;
        }
    };

    xhr.open("GET", page, true);
    xhr.send();
}