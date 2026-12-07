using System;

class PremiumCalculator
{
    static void Main()
    {
        PrintPremium("Asha", 24, 500000m);
        PrintPremium("Rahul", 42, 500000m);
        PrintPremium("Meera", 63, 500000m);
    }

    static void PrintPremium(string name, int age, decimal coverage)
    {
        decimal premium = CalculatePremium(age, coverage);
        Console.WriteLine($"{name} (age {age}): yearly premium = {premium:F2}");
    }

    // Sample rates, used only for practice
    static decimal CalculatePremium(int age, decimal coverage)
    {
        decimal rate;

        if (age < 30)
            rate = 0.01m;
        else if (age < 60)
            rate = 0.02m;
        else
            rate = 0.035m;

        return coverage * rate;
    }
}
