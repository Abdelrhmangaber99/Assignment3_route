var majorityElement = function(nums) {
    let set = {};
    let n = nums.length;
    
    for (let num of nums) {
        set[num] = (set[num] || 0) + 1;
    }
    
    for (let key in set) {
        if (set[key] > Math.floor(n / 2)) {
            return Number(key)
        }
    }
}

console.log(majorityElement([3,2,3]))
