    $(document).ready(function () {

        let library = JSON.parse(localStorage.getItem("library")) || [];

        renderTable();

        $("#formsubmit").on("click", function (eve) {
            // alert("hi")
            eve.preventDefault();


            let name = $("#name").val().trim();
            let category = $("#category").val();
            let stock = parseInt($("#stock").val());

            if (name == "" || category == "" || !stock) {
                alert("Please fill all fields");
                return;
            }

            let book = library.find(b => b.name.toLowerCase() === name.toLowerCase());

            if (category === "add") {

                if (book) {

                    book.stock += stock;

                } else {

                    library.push({
                        name: name,
                        category: "Add",
                        stock: stock,
                        borrow: 0
                    });

                }

            }

            if (category === "borrow") {

                if (!book) {
                    alert("Book not found");
                    return;
                }

                if (stock > book.stock) {
                    alert("Not enough stock");
                    return;
                }

                book.stock -= stock;
                book.borrow += stock;

            }

            localStorage.setItem("library", JSON.stringify(library));

            renderTable();

            $("#name").val("");
            $("#stock").val("");

        });


        function renderTable() {

            let rows = library.map((item, index) => {

                return `
<tr>
<td>${index+1}</td>
<td>${item.name}</td>
<td>${item.category}</td>
<td>${item.stock}</td>
<td>${item.borrow}</td>
</tr>
`

            }).join("");

            $("#tableBody").html(rows);


            let totalStock = 0;

            library
                .filter(book => book.category === "Add")
                .map(book => totalStock += book.stock);


            let totalBorrow = 0;

            library
                .map(book => totalBorrow += book.borrow);


            $("#total").text(totalStock);
            $("#borrow").text(totalBorrow);
            $("#remain").text(totalStock - totalBorrow);

        }


        $("#print").click(function () {

            window.print();

        });

    });