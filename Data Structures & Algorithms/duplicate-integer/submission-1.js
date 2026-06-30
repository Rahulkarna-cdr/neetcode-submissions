class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hashMap = {}
        for(let item of nums){
            hashMap[item] = (hashMap[item] || 0) +1
            if(hashMap[item]>1){
                return true
            }
        }
        return false
    }
}
