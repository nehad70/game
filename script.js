 let turn = 'X';

    function toggleBox(el) {
      if (el.textContent) return;
      el.textContent = turn;
      if (turn === 'X') {
        turn = 'O';
      } else {
        turn = 'X';
      }
    }

    const a = document.querySelector(".p");
    const cells = document.querySelectorAll('.manibox1');

    function result() {
      // Very simple example using your logic:
      // if first cell is 'X', show "win", otherwise "ti"
      if (cells[0].textContent === 'X') {
        a.innerHTML = "win";
      } else {
        a.innerHTML = "ti";
      }
    }

    function reset() {
      location.reload();
    }