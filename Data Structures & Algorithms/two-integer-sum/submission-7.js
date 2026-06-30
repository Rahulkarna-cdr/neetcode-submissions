class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numberSeen = new Map()
        for(let i=0;i<nums.length;i++){
            const compliment = target - nums[i]
            if(numberSeen.has(compliment)){
                return [numberSeen.get(compliment),i]
            }
            numberSeen.set(nums[i],i)
        }
    }
}
