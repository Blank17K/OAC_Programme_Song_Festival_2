let arr = [["page_1",6],["page_2",5],["page_3",4]];
let currentIndex = 0;

function nextPage() {
    if (currentIndex >= arr.length - 1) {
        return; // Already at last page
    }
    
    let currentpage = document.querySelector(`.${arr[currentIndex][0]}`);
    
    // Decrease z-index for all pages before current
    for (let i = 0; i <= currentIndex; i++) {
        arr[i][1]--;
        if(i==currentIndex){
            currentpage.classList.add("flip");
            setTimeout(()=>{
                document.querySelector(`.${arr[i][0]}`).style.zIndex = arr[i][1];
            },1000)
        }
        else
            document.querySelector(`.${arr[i][0]}`).style.zIndex = arr[i][1];
    }
    
    currentIndex++;
}

function previousPage() {
    if (currentIndex <= 0) {
        return; // Already at first page
    }
    
    let previousIndex = currentIndex - 1;
    let previouspage = document.querySelector(`.${arr[previousIndex][0]}`);
    
    // Increase z-index for all pages up to the previous one
    for (let i = 0; i <= previousIndex; i++) {
        arr[i][1]++;
        document.querySelector(`.${arr[i][0]}`).style.zIndex = arr[i][1];
    }
    
    previouspage.classList.remove("flip");
    currentIndex--;
}

let swipeStart = null;
const minimumSwipeDistance = 100;
const verticalSwipeTolerance = 20;

document.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) {
        return;
    }

    swipeStart = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY
    };
});

document.addEventListener("pointerup", (event) => {
    if (!swipeStart || event.pointerId !== swipeStart.pointerId) {
        return;
    }

    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;

    if (
        Math.abs(deltaX) < minimumSwipeDistance ||
        Math.abs(deltaY) > Math.abs(deltaX) + verticalSwipeTolerance
    ) {
        return;
    }

    if (deltaX < 0) {
        nextPage();
    } else {
        previousPage();
    }
});

document.addEventListener("pointercancel", () => {
    swipeStart = null;
});