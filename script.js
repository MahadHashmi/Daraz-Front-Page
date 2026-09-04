// Yh Function wysy hi banaya hy search option k liye yh sirf action show kryga k kiya hy k nhi
function searchProduct() {
    var search = document.getElementById("searchInput").value;
    if (search == "") {
        alert("Please enter a product name.");
    } else {
        alert("You searched for: " + search);
    }
}
/* YH AGAR LAGANA HY TOH LAGA LYNA NHI TOH REMOVE KRDYNA
// Yh jab koi product pr click kry ga usky liye hy
function productClicked(productName) {
    alert("You selected: " + productName);
}
//Yh jab shop pr koi click kry ga
function shopNow() {
    alert("Welcome to our shopping store!");
} 