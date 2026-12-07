using System;

class BankAccount
{
    public string Owner { get; }
    public decimal Balance { get; private set; }

    public BankAccount(string owner, decimal openingBalance)
    {
        Owner = owner;
        Balance = openingBalance;
    }

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentException("Amount must be more than zero.");

        Balance += amount;
    }

    public bool Withdraw(decimal amount)
    {
        if (amount <= 0 || amount > Balance)
            return false;

        Balance -= amount;
        return true;
    }
}

class Program
{
    static void Main()
    {
        BankAccount account = new BankAccount("Asha", 1000m);

        account.Deposit(500m);
        Console.WriteLine($"After deposit: {account.Balance}");

        Console.WriteLine($"Withdraw 300: {account.Withdraw(300m)}");
        Console.WriteLine($"Withdraw 5000: {account.Withdraw(5000m)}");
        Console.WriteLine($"Final balance of {account.Owner}: {account.Balance}");
    }
}
