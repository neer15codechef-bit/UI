function showResult(message) {
    console.log(message);  
    window.location.href = "thanks.html"; 
}

function checkGameEndWrapper(whiteTurn, getAllMoves, isKingInCheck) {

  // 1️⃣ Insufficient material
  if (isInsufficientMaterial()) {
    showResult("Match Draw 🤝 (Insufficient Material)");
    return true;
  }

  const moves = getAllMoves(whiteTurn);

  // 2️⃣ Checkmate
  if (moves.length === 0 && isKingInCheck(whiteTurn)) {
    showResult((whiteTurn ? "Black" : "White") + " Wins 🏆 (Checkmate)");
    return true;
  }

  // 3️⃣ Stalemate
  if (moves.length === 0 && !isKingInCheck(whiteTurn)) {
    showResult("Match Draw 🤝 (Stalemate)");
    return true;
  }

  return false;
}


function checkGameEndWrapper(whiteTurn, getAllMoves, isKingInCheck) {
    const moves = getAllMoves(whiteTurn);

    if (moves.length === 0 && isKingInCheck(whiteTurn)) {
        showResult((whiteTurn ? "Black" : "White") + " Wins 🏆 (Checkmate)");    
        return true;
    }

    if (moves.length === 0 && !isKingInCheck(whiteTurn)) {
        showResult("Match Draw 🤝 (Stalemate)");
        return true;
    }

    return false; 
}


