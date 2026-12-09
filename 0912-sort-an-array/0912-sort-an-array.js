var sortArray = function(nums) {
    if (nums.length <= 1) {
        return nums;
    }

    let mid = Math.floor(nums.length / 2);
    let left = [];
    let right = [];

    for (let i = 0; i < mid; i++) {
        left[left.length] = nums[i];
    }

    for (let i = mid; i < nums.length; i++) {
        right[right.length] = nums[i];
    }

    return merge(sortArray(left), sortArray(right));
};

function merge(left, right) {
    let i = 0;
    let j = 0;
    let result = [];

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result[result.length] = left[i];
            i++;
        } else {
            result[result.length] = right[j];
            j++;
        }
    }

    while (i < left.length) {
        result[result.length] = left[i];
        i++;
    }

    while (j < right.length) {
        result[result.length] = right[j];
        j++;
    }

    return result;
}