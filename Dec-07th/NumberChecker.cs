using System;

class NumberChecker
{
    static void Main()
    {
        int[] numbers = { 2, 7, 10, 15, 23 };

        foreach (int number in numbers)
        {
            string parity = number % 2 == 0 ? "even" : "odd";
            string prime = IsPrime(number) ? "prime" : "not prime";
            Console.WriteLine($"{number} is {parity} and {prime}");
        }
    }

    static bool IsPrime(int number)
    {
        if (number < 2) return false;

        for (int i = 2; i * i <= number; i++)
        {
            if (number % i == 0) return false;
        }

        return true;
    }
}
