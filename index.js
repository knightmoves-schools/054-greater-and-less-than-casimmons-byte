
function oldEnough(age) {
  if (age > 17) {
    return document.getElementById('result').innerHTML = 'old enough';
  }else{
    document.getElementById('result').innerHTML = 'not old enough';
  };
};
function underAge(age) {
  if (age < 18) {
    return document.getElementById('result').innerHTML = 'under age';
  }else{
    document.getElementById('result').innerHTML = 'not under age';