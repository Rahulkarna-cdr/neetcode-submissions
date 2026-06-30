class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !==t.length) return false;

        let hashMap = {}
        for(let item of s){
            hashMap[item] = (hashMap[item] || 0)+1
        }

        for(let item of t){
            if(!hashMap[item]){
                return false
            }
            hashMap[item]--
        }
    return true
    }
}
