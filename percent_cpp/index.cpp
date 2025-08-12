#include <iostream>
#include <string>
#include <algorithm> //all of
#include <cctype> //is digit

using str_t = std::string; // declare data type


float count(int percent, int val){
    return (percent / 100.0f) * val;
}

bool isInteger(const std::string& s) {
    if (s.empty()) {
        return false;
    }

    return std::all_of(s.begin(), s.end(), ::isdigit);// check all char in string from begin to end if it was digit
}

int main() {
    int val, percent;
    str_t input_x, input_y;
    std::cout << "percentage : ";
    std::cin >> input_x;
    std::cout << "out of : ";
    std::cin >> input_y;

    if(!isInteger(input_x) || !isInteger(input_y)){
        std::cout << "percentage and value must be number";
        return 0;
    }
    percent = std::stoi(input_x); // parsing data type
    val = std::stoi(input_y);

    std::cout << percent << "%" << " of " << val << " = " << count(percent, val);

    return 0;
}