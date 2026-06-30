class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let left = 0
        for(let i=left;i<nums.length;i++){
        let right = nums.length -1
            while(left<right){
                if(nums[left]+nums[right]===target){
                    return [left,right]
                }
            right--
            }
        left++
        }
    }
}
