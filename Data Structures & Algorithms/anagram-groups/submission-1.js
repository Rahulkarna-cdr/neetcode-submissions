class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const hashMap = {}

        for(let item of strs){
        let key = item.split('').sort().join('')

        if(!hashMap[key]){
            hashMap[key] = []
        }

        hashMap[key].push(item)
        }

        return Object.values(hashMap)

    }
}
